import { useEffect, useRef, useState } from 'react';
import { Game } from './engine/game';
import { store, useUI } from './engine/store';
import { HudLayer } from './ui/Hud';
import { MatchEnd, Menu, Paused } from './ui/Menu';

export function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [game, setGame] = useState<Game | null>(null);
  const screen = useUI((s) => s.screen);
  const error = useUI((s) => s.error);

  useEffect(() => {
    let g: Game | null = null;
    // 让“加载中”先绘制出来，再做约 1 秒的关卡烘焙；StrictMode 的首次挂载会在此之前被取消
    const id = window.setTimeout(() => {
      try {
        g = new Game(canvas.current!);
        setGame(g);
        if (import.meta.env.DEV || location.hash === '#debug') (window as unknown as { __game: Game }).__game = g;
      } catch (e) {
        console.error(e);
        store.set({ error: e instanceof Error ? e.message : String(e) });
      }
    }, 60);
    return () => {
      window.clearTimeout(id);
      g?.dispose();
      setGame(null);
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="stage" />
      {screen === 'loading' && (
        <div className="loading" role="status">
          <strong>盐线</strong>
          <span>{error ? `无法启动 3D 画面：${error}。请确认浏览器已开启 WebGL2 / 硬件加速。` : '正在生成地图并烘焙光照…'}</span>
        </div>
      )}
      {game && screen !== 'loading' && screen !== 'menu' && <HudLayer game={game} />}
      {game && screen === 'menu' && <Menu game={game} />}
      {game && screen === 'paused' && <Paused game={game} />}
      {game && screen === 'matchEnd' && <MatchEnd game={game} />}
    </>
  );
}
