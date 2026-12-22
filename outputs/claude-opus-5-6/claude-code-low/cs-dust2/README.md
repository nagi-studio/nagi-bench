# Saffron Gate · 藏红花之门

浏览器内的 5v5 爆破攻防第一人称射击原型。React 18 + TypeScript + three.js，无任何外部资产：模型、贴图、音效全部由代码生成。

这是一款**原创游戏**：地图、阵营、武器命名与造型均为自有设计，玩法遵循爆破类射击的通用规则。

```bash
npm install
npm run dev            # 开发
npm run build          # 类型检查 + 生产构建
npm test               # 无头模拟测试（连通性 / 伤害 / 回合规则 / 全 AI 对战，4 进程并行）
npm run test:browser   # 浏览器冒烟测试（需 playwright-core 与 Chromium，路径用 PW / CHROME 指定）
```

## 地图功能区

| 功能 | 本作区域 |
| --- | --- |
| 攻方 / 守方出生点 | 驼队营地 / 卫戍庭院 |
| 通往 A 的远程大道 | 长堤 |
| A 点 / B 点 | 染坊 / 盐仓 |
| 中路与可穿过的门体 | 中庭、铜门 |
| 通往 A 的高架小道 | 高渠 |
| 通往 B 的隧道 | 蓄水隧道（另有下水支线连中庭） |

## 武器定位

| 定位 | 本作武器 |
| --- | --- |
| 高伤害、强后坐力步枪 | KR-7 热风 |
| 高射速、低后坐力步枪 | VX-4 翠鸟 |
| 一枪致命的栓动狙击，右键开镜 | LR-90 巨碑 |
| 攻方 / 守方默认手枪 | P9 鹪鹩 / S45 静默 |
| 大口径手枪 | H50 蛇怪 |
| 近战 | 弯牙短刃 |

## 架构

```
src/sim/     纯逻辑，不依赖 three / React，可在 Node 中运行
  layout     地图唯一数据源（高度场 + 箱体），碰撞、寻路、渲染、小地图都由它派生
  world      AABB 碰撞、台阶、射线
  nav        网格 A* 与路径拉直
  weapons    武器数据表
  actor      角色状态、Intent、命中盒
  ai         队伍决策 TeamMind + 单兵状态机 BotBrain
  game       回合、C4、开火、伤害、观战与接管；通过事件对外广播
src/render/  只读模拟状态并绘制
src/audio/   订阅事件，Web Audio 合成
src/state/   engine（循环与装配）、store（React 外部 store）、input
src/ui/      React HUD 与菜单
```

**数据同步**：rAF 驱动固定 64Hz 物理步 → 用剩余时间插值渲染 → 以 15Hz 把状态压平成快照写入 store，组件用 `useSyncExternalStore` 按字段订阅。准星与小地图属于高频数据，绕过 React 直接读模拟状态。玩家和 AI 写同一个 `Intent` 结构，所以移动、开火、下包逻辑完全共用，接管队友只是切换 `controlled` id。

**扩展武器**：在 `sim/weapons.ts` 加一行数据，在 `render/weaponModels.ts` 加外形，在 `audio/sfx.ts` 加音色。
