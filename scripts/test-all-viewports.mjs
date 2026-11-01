import { spawn } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tmpDir = path.join(os.tmpdir(), 'chrome-capture-after-' + Date.now());
fs.mkdirSync(tmpDir, { recursive: true });

const artifactDir = 'C:\\Users\\DEV SOLANKI\\.gemini\\antigravity\\brain\\a86fb954-8a15-4bd3-b5e3-eb917e910d93';
const outputDir = path.join(artifactDir, 'screenshots');
fs.mkdirSync(outputDir, { recursive: true });

const viewports = [
  { width: 1280, height: 720, name: '1280x720' },
  { width: 1366, height: 768, name: '1366x768' },
  { width: 1440, height: 900, name: '1440x900' },
  { width: 1536, height: 864, name: '1536x864' },
  { width: 1600, height: 900, name: '1600x900' },
  { width: 1920, height: 1080, name: '1920x1080' },
  { width: 2560, height: 1440, name: '2560x1440' },
  { width: 1024, height: 768, name: '1024x768' },
  { width: 768, height: 1024, name: '768x1024' },
  { width: 390, height: 844, name: '390x844' },
];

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
  const proc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9226',
    '--remote-debugging-address=127.0.0.1',
    `--user-data-dir=${tmpDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    'about:blank'
  ], { stdio: 'ignore' });

  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 400));
    try {
      const res = await fetch('http://127.0.0.1:9226/json/list');
      if (res.ok) {
        const targets = await res.json();
        const pageTarget = targets.find(t => t.type === 'page') || targets[0];
        if (pageTarget && pageTarget.webSocketDebuggerUrl) {
          return { proc, wsUrl: pageTarget.webSocketDebuggerUrl };
        }
      }
    } catch {}
  }
  throw new Error('Chrome failed to start on port 9226');
}

async function main() {
  console.log('Connecting to Chrome...');
  const { proc, wsUrl } = await startChrome();
  const client = new ChromeClient(wsUrl);
  await client.ready();

  await client.send('Page.enable');
  await client.send('DOM.enable');
  await client.send('Runtime.enable');

  for (const vp of viewports) {
    console.log(`Capturing viewport: ${vp.name}...`);
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.width < 768,
    });

    await client.send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 1200));

    // Disable loader and ensure animations settle
    await client.send('Runtime.evaluate', {
      expression: `
        sessionStorage.setItem('anvaya_has_loaded', 'true');
        const curtain = document.querySelector('[class*="z-[10000]"]');
        if (curtain) curtain.style.display = 'none';
      `
    });

    await new Promise(r => setTimeout(r, 600));

    // Check for horizontal overflow
    const overflowCheck = await client.send('Runtime.evaluate', {
      expression: `
        (() => {
          const docWidth = document.documentElement.offsetWidth;
          const scrollWidth = document.documentElement.scrollWidth;
          return {
            hasOverflow: scrollWidth > docWidth,
            docWidth,
            scrollWidth
          };
        })()
      `,
      returnByValue: true,
    });

    console.log(`  Overflow check [${vp.name}]:`, overflowCheck.result.value);

    // Take screenshot of above the fold
    const screenshot = await client.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
    });

    const filePath = path.join(outputDir, `after_${vp.name}.png`);
    fs.writeFileSync(filePath, Buffer.from(screenshot.data, 'base64'));
    console.log(`Saved screenshot: ${filePath}`);
  }

  // Also capture key pages at 1366x768 to verify
  const testPages = ['/services', '/projects', '/about', '/contact', '/blog'];
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1366,
    height: 768,
    deviceScaleFactor: 1,
    mobile: false,
  });

  for (const route of testPages) {
    console.log(`Capturing page: ${route} at 1366x768...`);
    await client.send('Page.navigate', { url: `http://localhost:3000${route}` });
    await new Promise(r => setTimeout(r, 1200));

    await client.send('Runtime.evaluate', {
      expression: `
        sessionStorage.setItem('anvaya_has_loaded', 'true');
        const curtain = document.querySelector('[class*="z-[10000]"]');
        if (curtain) curtain.style.display = 'none';
      `
    });

    await new Promise(r => setTimeout(r, 500));

    const screenshot = await client.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
    });

    const pageName = route.replace('/', '');
    const filePath = path.join(outputDir, `after_1366x768_${pageName}.png`);
    fs.writeFileSync(filePath, Buffer.from(screenshot.data, 'base64'));
    console.log(`Saved screenshot: ${filePath}`);
  }

  client.close();
  proc.kill();
  console.log('Done capturing all verification screenshots!');
}

main().catch(console.error);
