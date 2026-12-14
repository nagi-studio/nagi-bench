# 静海 · Silent Orbit

一部 300 秒的程序化 Three.js 体素电影，改编自章北海购买陨石、制作陨石子弹并在太空中刺杀航天领导人的叙事素材。

## 运行

```bash
bun run dev
```

生产构建与预览：

```bash
bun run build
bun run preview
```

构建产物位于 `dist/`，入口为 `dist/index.html`。所有 JavaScript、CSS 与媒体资源均由 Vite 输出到 `dist/assets/`，不依赖 CDN。

## 操作

- 点击画面中央按钮或按空格播放 / 暂停。
- 底部时间轴可跳转；左右方向键每次跳转 5 秒。
- 底部可调节音量或进入全屏。
- 字幕由 `src/cues.js` 中的 `voiceCues` 集中驱动，格式固定为 `【说话者】文本`。

## 项目结构

- `src/cues.js`：21 条语音 cue 与 33 条声音 cue。
- `src/figures.js`：Voxel Kit 人物、服装、贴图与道具。
- `src/world.js`：程序化体素几何、材质、星球、空间站与镜头工具。
- `src/interiors.js`：收藏室、车间、地下室、航天服舱与记忆场景。
- `src/orbital.js`：上升、等待、合影、射击、弹道、命中与返航场景。
- `src/shots.js`：18 个绝对时间镜头及确定性表演。
- `src/audio.js`：全部 Web Audio API 程序化音效。
- `src/main.js`：播放器、舞台、字幕控制、片头片尾与交互。
- `STORYBOARD.md`：叙事取舍与完整分镜。

## 验证

```bash
bun tools/smoke.mjs
bun tools/audio-smoke.mjs
bun tools/player-smoke.mjs
bun run build
```

`tools/render-previews.mjs` 可生成 18 个镜头的离线 CPU 预览图，用于构图检查；它不属于运行时依赖。
