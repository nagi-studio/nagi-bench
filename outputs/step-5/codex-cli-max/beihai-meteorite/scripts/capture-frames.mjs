const targets = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const target = targets.find((item) => item.type === "page");
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
let sequence = 0;
const pending = new Map();
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (!message.id) return;
  const item = pending.get(message.id);
  if (!item) return;
  pending.delete(message.id);
  if (message.error) item.reject(new Error(JSON.stringify(message.error)));
  else item.resolve(message.result);
});
function send(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 480, height: 320, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: "http://127.0.0.1:4174/" });
for (let attempt = 0; attempt < 90; attempt += 1) {
  if (await evaluate("Boolean(window.__film)").catch(() => false)) break;
  await sleep(1000);
}
const frames = [
  [23, "dialogue"],
  [12, "museum"],
  [50, "mars"],
  [96, "workshop"],
  [170, "orbit"],
  [220, "prepare"],
  [130.5, "gunshot"],
  [265.5, "first-impact"],
  [275, "aftermath"],
  [295, "ending"],
];
for (const [time, name] of frames) {
  await evaluate(`void window.__film.player.seek(${time})`);
  await sleep(700);
  const shot = await send("Page.captureScreenshot", { format: "png", fromSurface: false, optimizeForSpeed: true });
  await Bun.write(`/tmp/check-${name}.png`, Buffer.from(shot.data, "base64"));
  console.log(name, time);
}
socket.close();
