import { spawn } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tmpDir = path.join(os.tmpdir(), 'chrome-modal-submit-' + Date.now());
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
      const reqId = this.id++;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          this.callbacks.delete(reqId);
          reject(new Error(`Timeout (${timeoutMs}ms) for ${method}`));
        }, timeoutMs);

        this.callbacks.set(reqId, {
          resolve: (val) => { clearTimeout(timer); resolve(val); },
          reject: (err) => { clearTimeout(timer); reject(err); }
        });
        this.ws.send(JSON.stringify({ id: reqId, method, params }));
      });
  }

  close() {
    this.ws.close();
  }
}

async function startChrome() {
  const port = 9241;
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
  console.log('Testing modal submission...');
  const { proc, wsUrl } = await startChrome();
  const client = new ChromeClient(wsUrl);
  await client.ready();

  await client.send('Page.enable');
  await client.send('DOM.enable');
  await client.send('Runtime.enable');

  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1366,
    height: 768,
    deviceScaleFactor: 1,
    mobile: false
  });

  await client.send('Page.navigate', { url: 'http://localhost:3000/' });
  await new Promise(r => setTimeout(r, 2000));

  // Open modal
  await client.send('Runtime.evaluate', {
    expression: `
      sessionStorage.setItem('anvaya_has_loaded', 'true');
      const curtain = document.querySelector('[class*="z-[10000]"]');
      if (curtain) curtain.style.display = 'none';

      window.openStrategyModal();
    `
  });

  await new Promise(r => setTimeout(r, 600));

  // Fill form and submit
  const submitEval = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const nameInput = document.querySelector('input[name="name"]');
        const waInput = document.querySelector('input[name="whatsapp"]');
        const emailInput = document.querySelector('input[name="email"]');
        const serviceSelect = document.querySelector('select[name="service"]');
        const submitBtn = document.querySelector('button[type="submit"]');

        if (!nameInput || !waInput || !emailInput || !serviceSelect || !submitBtn) {
          return { error: 'Inputs not found' };
        }

        nameInput.value = 'Dev Solanki';
        waInput.value = '+91 9313220796';
        emailInput.value = 'dev@anvayaautomation.com';
        serviceSelect.value = 'AI Automation & Workflows';

        submitBtn.click();
        return { success: true };
      })()
    `,
    returnByValue: true
  });

  console.log('Form fill result:', submitEval.result.value);

  // Wait for submission response and transition to success state
  await new Promise(r => setTimeout(r, 4500));

  const successCheck = await client.send('Runtime.evaluate', {
    expression: `
      (() => {
        const successTitle = document.querySelector('h3');
        const returnBtn = document.querySelector('button');
        return {
          title: successTitle ? successTitle.innerText : null,
          hasReturnBtn: !!returnBtn
        };
      })()
    `,
    returnByValue: true
  });

  console.log('Success state check:', successCheck.result.value);

  // Capture success screenshot
  const shot = await client.send('Page.captureScreenshot', { format: 'png' });
  const filePath = path.join(artifactDir, 'modal_success_state.png');
  fs.writeFileSync(filePath, Buffer.from(shot.data, 'base64'));
  console.log(`Saved screenshot: ${filePath}`);

  client.close();
  proc.kill();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
