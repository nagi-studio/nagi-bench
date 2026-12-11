# 合影

一部 3 分 34 秒的程序化体素短片，改编自所提供的章北海与陨石收藏者片段。42 个镜头共用一条 214 秒的时间轴。片头和片尾均计入时长。

## 放映

直接打开 `dist/index.html`。保留同级 `assets/` 目录。也可以在项目目录执行 `bun run preview`，从显示的本地地址观看。建议使用启用硬件加速的现代浏览器，支持 WebGL 2 和 Web Audio。

点击播放按钮或画面启播并解锁声音，空格暂停或继续。可以拖动进度条定位，用方向键前后移动五秒。结束后再次点击播放即可从头重放。

本项目使用随环境提供的只读离线模块，无需安装依赖。`bun run dev` 启动开发预览，`bun run build` 重新构建。Vite 使用相对路径，输出一个独立的经典脚本和独立样式表，支持直接从磁盘加载。

## 配音交接

`src/voices.js` 导出的 `voiceCues` 是全片唯一的语音清单。38 条 cue 均含 `id`、`kind`、`speaker`、`text`、`delivery`、`start`、`end`。时间以秒计，起点包含、终点不包含。字幕与人物说话表情读取同一份清单。可用下面的命令导出 JSON。

```sh
bun -e 'import {voiceCues} from "./src/voices.js"; console.log(JSON.stringify(voiceCues, null, 2))'
```

没有人声轨。风雨、室内反射、机床、调压器气流、通讯底噪和配乐均由 `src/sound.js` 在运行时合成。161.7 至 167.03 秒的舱外远景与碎石特写完全静音。开火近景只保留服内传导的低频闷震。破裂与警报段切入受损航天服和通讯频道的听觉视角。

## 制作文件

| 文件 | 内容 |
| --- | --- |
| `src/main.js` | 剪辑表、播放、字幕和画面切换 |
| `src/cast.js` | Voxel Kit 人物、皮肤、服装、表情与道具 |
| `src/earth.js` | 雨巷、藏星斋与片尾 |
| `src/work.js` | 模型车间与地下室 |
| `src/orbit.js`、`src/cosmos.js` | 轨道镜头、体素地球、日落、船坞与黄河站 |
| `src/photo.js` | 气闸、合影队列与救援演出 |
| `src/lib.js`、`src/lens.js`、`src/software.js` | 场景构件、景深、颗粒与软件渲染灯光简化 |
