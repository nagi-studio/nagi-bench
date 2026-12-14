const targetList = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const target = targetList.find((item) => item.type === "page");
if (!target) throw new Error("No Chromium page target");

const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let sequence = 0;
const pending = new Map();
const exceptions = [];
const consoleErrors = [];

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id) {
    const item = pending.get(message.id);
    if (!item) return;
    pending.delete(message.id);
    if (message.error) item.reject(new Error(JSON.stringify(message.error)));
    else item.resolve(message.result);
    return;
  }
  if (message.method === "Runtime.exceptionThrown") {
    exceptions.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
  }
  if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
    consoleErrors.push(message.params.args.map((arg) => arg.value ?? arg.description).join(" "));
  }
  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
    consoleErrors.push(message.params.entry.text);
  }
});

function send(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
  return result.result.value;
}

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function screenshot(name) {
  if (process.env.CAPTURE === "0") return;
  await sleep(900);
  const result = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await Bun.write(`/tmp/${name}.png`, Buffer.from(result.data, "base64"));
}

async function clickPlayButton() {
  const rect = await evaluate(`(() => {
    const button = document.querySelector('[data-action="play"]');
    const r = button.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()`);
  await send("Input.dispatchMouseEvent", { type: "mousePressed", ...rect, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", ...rect, button: "left", clickCount: 1 });
}

async function seekControl(seconds) {
  await evaluate(`(() => {
    const input = document.querySelector('[data-action="seek"]');
    input.value = String(${seconds});
    input.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
}

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 640, height: 400, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: "http://127.0.0.1:4174/" });
for (let attempt = 0; attempt < 90; attempt += 1) {
  const ready = await evaluate("Boolean(window.__film)").catch(() => false);
  if (ready) break;
  await sleep(1000);
}

const initial = await evaluate(`({
  ready: Boolean(window.__film),
  duration: window.__film?.player.duration,
  state: window.__film?.player.state,
  time: window.__film?.player.currentTime,
  shots: window.__film?.player.getShots().length,
  cues: window.__film?.player.getCues().length,
  canvas: Boolean(document.querySelector('#stage canvas')),
  webgl: Boolean(document.querySelector('#stage canvas')?.getContext('webgl2')),
})`);
await screenshot("film-opening");
if (!initial.ready || !initial.canvas) {
  console.log(JSON.stringify({ initial, exceptions, consoleErrors }, null, 2));
  socket.close();
  process.exit(1);
}

await clickPlayButton();
await sleep(2600);
const playing = await evaluate(`({
  state: window.__film.player.state,
  time: window.__film.player.currentTime,
  audio: window.__film.audio ? 'unlocked-or-created' : 'missing',
  playLabel: document.querySelector('[data-action="play"]').getAttribute('aria-label'),
})`);

await clickPlayButton();
await sleep(400);
const pausedA = await evaluate(`({ state: window.__film.player.state, time: window.__film.player.currentTime })`);
await sleep(700);
const pausedB = await evaluate(`({ state: window.__film.player.state, time: window.__film.player.currentTime })`);

await seekControl(150);
await sleep(500);
const midpoint = await evaluate(`({
  state: window.__film.player.state,
  time: window.__film.player.currentTime,
  subtitle: document.querySelector('.ab-cinematic-subtitle').textContent,
  activeShots: window.__film.player.getShots().filter(s => window.__film.player.currentTime >= s.start && window.__film.player.currentTime < s.end).map(s => s.id),
})`);
await screenshot("film-midpoint");

await seekControl(229.5);
await sleep(500);
const climax = await evaluate(`({
  time: window.__film.player.currentTime,
  scopeOpacity: getComputedStyle(document.querySelector('#scope')).opacity,
  subtitle: document.querySelector('.ab-cinematic-subtitle').textContent,
})`);
await screenshot("film-climax");

await seekControl(275);
await sleep(500);
const impact = await evaluate(`({
  time: window.__film.player.currentTime,
  subtitle: document.querySelector('.ab-cinematic-subtitle').textContent,
})`);
await screenshot("film-impact");

await seekControl(295);
await sleep(500);
const ending = await evaluate(`({
  time: window.__film.player.currentTime,
  title: document.querySelector('#title-card h1').textContent,
  subtitle: document.querySelector('.ab-cinematic-subtitle').textContent,
})`);
await screenshot("film-ending");

await send("Emulation.setDeviceMetricsOverride", { width: 640, height: 400, deviceScaleFactor: 1, mobile: false });
await sleep(400);
const resized = await evaluate(`({
  width: document.querySelector('#stage canvas').clientWidth,
  height: document.querySelector('#stage canvas').clientHeight,
  time: window.__film.player.currentTime,
})`);

console.log(JSON.stringify({ initial, playing, pausedA, pausedB, midpoint, climax, impact, ending, resized, exceptions, consoleErrors }, null, 2));
socket.close();
