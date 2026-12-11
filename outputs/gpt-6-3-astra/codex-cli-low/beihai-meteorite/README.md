# 留影

一部 132 秒、16∶9 的 Three.js 体素短片。两个相隔三个月的场景由合影倒数串起。片尾回到桌上的一杯茶。

## 运行

在预装工具链的工作区运行 `bun run dev`。执行 `bun run build` 生成静态站点。可将整个 `dist/` 作为静态目录提供，通过浏览器访问其 `index.html`。请保留同级的 `assets/`。点击播放解锁音频。建议使用开启硬件加速的 WebGL 2 浏览器。

## 后期

- `main.js` 的 edits 以秒标记 31 个镜头的入点、场景、摄影机起止位置、视线和滚转。表演和粒子由时间轴直接计算。
- `sound.js` 导出 voiceCues。每条包含 id、kind、speaker、text、delivery、start、end，时间基准为片头起算的秒。字幕由播放器读取。没有人声轨道。
- 需要在配音台上使用独立清单时，运行以下命令。
  
  ```sh
  bun -e "import { voiceCues } from './sound.js'; console.log(JSON.stringify(voiceCues,null,2))" > voices.json
  ```
- soundCues 与 register 管理 Web Audio 合成。太空中的短促低频脉冲代表服内传导，泄压和呼救以通讯频道的听感出现。
