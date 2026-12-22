import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

// 引擎持有 WebGL 上下文与指针锁，刻意不使用 StrictMode 的双重挂载
createRoot(document.getElementById('root')!).render(<App />);
