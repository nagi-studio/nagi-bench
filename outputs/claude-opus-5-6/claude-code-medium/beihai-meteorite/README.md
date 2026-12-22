# 陨石雨

Three.js 程序化体素短片，全长 5 分 46 秒（346 秒）。

- 构建：`bun run build`，产物在 `dist/`
- 操作：点击画面或空格播放／暂停，← → 跳转 5 秒，F 全屏

| 文件 | 内容 |
| --- | --- |
| `src/voice.ts` | 全部语音清单（七字段），字幕的唯一来源；按 `id` 配音 |
| `src/shots.ts` | 全部分镜、表演、机位与日落时间线 |
| `src/audio/cues.ts` / `synth.ts` | 声音时间表 / Web Audio 合成器 |
| `src/cast.ts` | 人物贴图、服装、手持道具（Voxel Kit 装配） |
| `src/sets/` | 四合院、车间、地下室、舱室、轨道、黄河站 |
| `src/vox.ts` / `fx.ts` | 体素网格与遮蔽 / 地球、太阳、瞄准镜、雾气 |
| `tools/bake_glyphs.py` | 仅开发时使用：把片中像素字烘焙成 `src/glyphs.ts` |
