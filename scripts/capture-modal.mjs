import { spawn } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tmpDir = path.join(os.tmpdir(), 'chrome-modal-clean-' + Date.now());
fs.mkdirSync(tmpDir, { recursive: true });

const artifactDir = 'C:\\Users\\DEV SOLANKI\\.gemini\\antigravity\\brain\\a86fb954-8a15-4bd3-b5e3-eb917e910d93';

class ChromeClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 1;
    this.callbacks = new Map();

    this.ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (data.id && this.callbacks.has(data.id)) {
        const { resolve, reject } = this.callbacks.get(data.id);
        this.callbacks.delete(data.id);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };
  }

  async ready() {
    if (this.ws.readyState === WebSocket.OPEN) return;
    await new Promise(r => { this.ws.onopen = r; });
  }

  send(method, params = {}, timeoutMs = 15000) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.callbacks.delete(id);
        reject(new Error(`Timeout (${timeoutMs}ms) for ${method}`));
      }, timeoutMs);

      this.callbacks.set(id, {
        resolve: (val) => { clearTimeout(timer); resolve(val); },
        reject: (err) => { clearTimeout(timer); reject(err); }
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

async function startChrome() {
  const port = 9240;
  const proc = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${tmpDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    'about:blank'
  ], { stdio: 'ignore' });

  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 400));
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const pageTarget = targets.find(t => t.type === 'page') || targets[0];
        if (pageTarget && pageTarget.webSocketDebuggerUrl) {
          return { proc, wsUrl: pageTarget.webSocketDebuggerUrl };
        }
      }
    } catch {}
  }
  throw new Error(`Chrome failed to start on port ${port}`);
}

async function main() {
  console.log('Starting headless Chrome...');
  const { proc, wsUrl } = await startChrome();
  const client = new ChromeClient(wsUrl);
  await client.ready();

  await client.send('Page.enable');
  await client.send('DOM.enable');
  await client.send('Runtime.enable');

  const viewports = [
    { name: 'desktop_1366x768', width: 1366, height: 768, isMobile: false },
    { name: 'tablet_768x1024', width: 768, height: 1024, isMobile: true },
    { name: 'mobile_390x844', width: 390, height: 844, isMobile: true }
  ];

  for (const vp of viewports) {
    console.log(`Setting viewport: ${vp.name}...`);
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.isMobile
    });

    await client.send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 1800));

    // Disable loader and open modal
    await client.send('Runtime.evaluate', {
      expression: `
        sessionStorage.setItem('anvaya_has_loaded', 'true');
        const curtain = document.querySelector('[class*="z-[10000]"]');
        if (curtain) curtain.style.display = 'none';

        if (window.openStrategyModal) {
          window.openStrategyModal();
        } else {
          window.dispatchEvent(new CustomEvent('open-strategy-modal'));
        }
      `
    });

    // Wait for modal animation
    await new Promise(r => setTimeout(r, 700));

    const check = await client.send('Runtime.evaluate', {
      expression: `
        (() => {
          const dialog = document.querySelector('[role="dialog"]');
          const title = document.getElementById('strategy-modal-title');
          const form = document.querySelector('form');
          const button = form ? form.querySelector('button[type="submit"]') : null;
          return {
            hasDialog: !!dialog,
            title: title ? title.innerText.replace(/\\n/g, ' ') : null,
            fields: form ? Array.from(form.querySelectorAll('input, select')).map(el => el.name) : [],
            buttonText: button ? button.innerText : null
          };
        })()
      `,
      returnByValue: true
    });

    console.log(`[${vp.name}] Status:`, check.result.value);

    // Capture screenshot
    const shot = await client.send('Page.captureScreenshot', { format: 'png' });
    const filePath = path.join(artifactDir, `modal_${vp.name}.png`);
    fs.writeFileSync(filePath, Buffer.from(shot.data, 'base64'));
    console.log(`Saved screenshot: ${filePath}`);
  }

  client.close();
  proc.kill();
  console.log('All modal tests and captures completed!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
