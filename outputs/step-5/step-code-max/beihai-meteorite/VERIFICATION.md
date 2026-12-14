# 验证记录

## 已通过

- `bun run build`：成功生成标准 Vite `dist/index.html` 与 `dist/assets/`。
- `bun tools/smoke.mjs`：18 个镜头、90 个确定性时间采样全部通过；55 个 Voxel Kit 人物、1,465 个网格、约 242,364 个三角形；无非法位置或四元数。
- `bun tools/audio-smoke.mjs`：29 个 Web Audio 工厂全部实例化并停止成功，覆盖 28 个实际使用的声音名称。
- `bun tools/player-smoke.mjs`：播放推进、暂停冻结、中点跳转、高潮跳转、结尾跳转、字幕 cue 激活、到时结束与重播全部通过。
- 语音清单审计：21 条 cue 均严格包含 `id`、`kind`、`speaker`、`text`、`delivery`、`start`、`end` 七个字段；总时长 300 秒。
- 资源审计：源码与产物中无外部 HTTP 资源、音频文件、录音采样或 `data:audio`。
- 预览服务器审计：`dist/index.html`、本地 JS 与 CSS 均返回 HTTP 200。
- `tools/render-previews.mjs`：18 个镜头均生成有效离线 CPU 预览，已检查人物贴图、场景构图、空间站环体与地球表现。

## 环境限制

当前容器没有可用的 Chromium、Firefox 或 Playwright 浏览器二进制。`/usr/bin/chromium-browser` 是 Snap 包装器，执行时提示需要安装 Chromium Snap；系统中也未发现可替代的浏览器可执行文件。因此无法完成“真实浏览器点击播放、暂停、跳转并读取控制台”的最终实测。播放器状态机与场景确定性已通过独立测试，但该项浏览器实测仍受环境阻塞。
