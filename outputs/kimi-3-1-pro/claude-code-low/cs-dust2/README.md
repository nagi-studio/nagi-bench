# DUST // PROTOCOL

一个可直接运行的 **Vite + React 18 + TypeScript + three.js** 3D 第一人称 5v5 原型。地图、人物、武器、UI 图形与声音均由代码生成；没有模型、贴图或音频资产文件，也没有游戏引擎、物理库或寻路库。

## 运行

```bash
npm install
npm run dev
```

打开终端显示的本地地址（默认 `http://localhost:5173`）。点击“进入战场”，再点击画面锁定鼠标。`Esc` 释放鼠标并暂停。

```bash
npm run build       # TypeScript 检查 + 生产构建
npm run preview     # 预览生产构建
```

需要支持 WebGL 2、Pointer Lock 和 Web Audio 的现代桌面浏览器。

## 操作

| 按键 | 功能 |
| --- | --- |
| WASD / 空格 / Shift | 移动 / 跳跃 / 静步 |
| 鼠标 | 转动视角 |
| 左键 | 开火 / 挥刀 |
| 右键 | AWP 开镜 |
| R | 换弹 |
| 1 / 2 / 3 / 滚轮 | 主武器 / 副武器 / 刀 / 循环切换 |
| E（按住） | 在包点下包，或在 C4 旁拆包 |
| B | 准备阶段购买菜单 |
| 购买菜单内 1–4 | 步枪 / AWP / 沙鹰 / 护甲 |
| 阵亡后 Q | 切换存活队友视角 |
| 阵亡后 E | 接管当前队友 Bot |

第一回合默认是标准手枪局：默认阵营手枪、无护甲、$800。仍可购买沙鹰和护甲，但不能购买主武器。后续回合 AI 自动采购，玩家可在准备阶段采购。

## 战术规则

- 每队 5 人，玩家 + 4 Bot 对抗 5 Bot，可选择 T 或 CT。
- T 携带 C4 前往 A/B 包点，持续安放 3.2 秒；爆炸倒计时 40 秒。
- 持包者死亡会掉落 C4，其他 T 靠近自动拾取。
- CT 靠近 C4 持续拆除 5 秒。
- T 清空 CT 或 C4 爆炸获胜；CT 清空未下包的 T、拆除 C4 或守住回合计时获胜。
- AK / M4 / AWP / Glock / USP / 沙鹰 / 刀拥有独立伤害、射速、弹匣、扩散和后坐力数据。
- Hitbox 分为头、胸、腹、双臂和双腿；爆头基础伤害严格为胸部两倍，护甲按武器穿透系数减伤并损耗。

## 架构

```text
src/
  game/
    types.ts       全局数据契约与快照类型
    weapons.ts     可扩展武器数据表
    map.ts         Dust2 几何、包点、出生点与战术路线
    physics.ts     分轴滑动碰撞、重力、AABB 射线和视线遮挡
    navigation.ts  自建 A*、MinHeap、路径拉直与行走空间检测
    engine.ts      固定步长回合引擎、Hitbox、AI FSM、C4 与经济
    renderer.ts    three.js 程序化地图、关节角色、FP 模型与特效
    audio.ts       Web Audio 噪声/振荡器合成音效
    Game.ts        输入、Pointer Lock、固定步长循环和生命周期
  components/
    Minimap.tsx    实时战术 SVG 小地图
  App.tsx          部署界面与 HUD
```

模拟以 60 Hz 固定步长运行，渲染使用 `requestAnimationFrame`。React 不持有逐帧实体状态，而是订阅 10 Hz 的只读快照；输入直接进入引擎，避免 React 重渲染影响帧率。AI 感知分帧执行，路径按目标与卡墙检测动态重算。

## 核心引擎测试（Node 22）

不依赖 npm 包，使用 Node 22 类型剥离直接执行纯引擎：

```bash
npm run test:engine  # 武器/护甲/遮挡/C4/接管断言
npm run test:smoke   # 九条地图路线 + 150 秒 AI 实战模拟
```
