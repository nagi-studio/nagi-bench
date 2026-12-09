import { useEffect, useRef, useState } from 'react';
import { GameController } from './game/Controller';
import { Hud } from './ui/HUD';

export default function App() {
  const host = useRef<HTMLDivElement>(null);
  const [controller, setController] = useState<GameController | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let c: GameController | null = null;
    try {
      c = new GameController(el);
      c.start();
      setController(c);
    } catch (err) {
      console.error(err);
      setError('无法初始化 3D 渲染（WebGL 不可用）。请使用开启了硬件加速的桌面浏览器。');
    }
    return () => {
      c?.dispose();
      setController(null);
    };
  }, []);

  return (
    <div className="app">
      <div className="viewport" ref={host} />
      {controller && <Hud controller={controller} />}
      {error && <div className="fatal">{error}</div>}
    </div>
  );
}
