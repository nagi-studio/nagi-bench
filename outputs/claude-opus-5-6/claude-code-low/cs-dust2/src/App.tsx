import { useEffect, useRef, useState } from 'react';
import { Engine } from './state/engine';
import { ui } from './state/store';
import { Hud } from './ui/Hud';
import { GameOver, Menu, Pause } from './ui/Menu';

export function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [engine, setEngine] = useState<Engine | null>(null);
  const [error, setError] = useState('');
  const screen = ui.use(s => s.screen), paused = ui.use(s => s.paused);

  // 引擎生命周期与组件绑定；StrictMode 双挂载下也会完整释放
  useEffect(() => {
    let e: Engine;
    try { e = new Engine(canvas.current!); } catch (err) { setError(String(err)); return; }
    setEngine(e);
    if (new URLSearchParams(location.search).has('debug')) Object.assign(window, { __engine: e, __ui: ui });
    return () => { e.dispose(); setEngine(null); ui.set({ screen: 'menu', paused: false }); };
  }, []);

  return (
    <div className="app">
      <canvas ref={canvas} onClick={() => { if (engine && screen === 'game' && !paused && !engine.input.locked) void engine.input.lock(); }} />
      {error && <div className="panel fatal"><h2>无法启动 WebGL</h2><p>请使用支持 WebGL2 的浏览器并开启硬件加速。</p><code>{error}</code></div>}
      {engine && screen === 'menu' && <Menu engine={engine} />}
      {engine && screen === 'game' && <Hud engine={engine} />}
      {engine && screen === 'game' && paused && <Pause engine={engine} />}
      {engine && screen === 'over' && <GameOver engine={engine} />}
    </div>
  );
}
