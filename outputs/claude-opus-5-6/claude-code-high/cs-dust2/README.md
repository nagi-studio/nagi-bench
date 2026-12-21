# 盐线 SALTLINE

浏览器里直接运行的 5v5 爆破战术射击原型。React 18 + TypeScript + three.js，无任何外部资产文件：地图、角色、武器、贴图、音效全部由代码生成。

这是一款原创游戏：关卡「盐厂」、两个阵营（潮匪 / 港卫）、美术和音效都是自己设计的，玩法遵循爆破模式的通用规则。

```bash
npm install
npm run dev        # 打开终端里显示的地址
npm run build      # 类型检查 + 生产构建
npm run test:sim   # 无头回归测试：地图连通、碰撞、伤害、C4 规则、AI 整场对局
```

需要支持 WebGL2 的桌面浏览器。核显机器可在菜单把画质调为「低」。

## 操作

| 键 | 作用 | 键 | 作用 |
|---|---|---|---|
| WASD | 移动 | 1 / 2 / 3、滚轮、Q | 切换武器 |
| 空格 | 跳跃 | R | 换弹 |
| Shift | 静步 | E（按住） | 安放 / 拆除 C4 |
| C | 下蹲 | G | 丢下 C4 |
| 左键 | 开火 | B | 选择武器（长枪局开局 12 秒内） |
| 右键 | AWP 开镜（两级） | F | 阵亡后接管队友 |
| Tab | 记分板 | Esc | 暂停 |

下蹲没有用 Ctrl，因为浏览器里 Ctrl+W 会关闭标签页，网页无法拦截。

## 地图区域

T 出生点（旧码头）、CT 出生点（港务所）、A 大（晒盐道）、A 点（盐仓平台）、中路（卤水渠）与中门、猫道（输送桥）、B 洞（盐窖）、B 点（装船场），另有 B 小、中洞连廊、CT 侧坡道与后街。

- T → A 大 → A 点
- T → 中路外场 → 中门 → 中路 → CT
- 中路外场 → 猫道 → A 点（可从猫道跳下中路，反向上不来）
- T → B 洞 → B 点；中路外场 → 中洞连廊 → B 洞
- 中路 → B 小 → B 点
- CT → A 点 / B 点 / 中路

## 架构

```
src/
  core/math.ts          数学与可复现随机数
  map/level.ts          关卡数据：默认实心、挖出可走区域，合并成 AABB
  map/collision.ts      均匀网格宽相、DDA 射线
  map/nav.ts            导航网格（有向边，支持跳落）、A*、拉绳平滑
  sim/world.ts          权威模拟：回合、C4、开火、伤害、视野、听觉、接管
  sim/movement.ts       加速 / 摩擦 / 跳跃 / 蹲伏 / 上台阶
  sim/weapons.ts        武器表、伤害与护甲公式
  sim/hitbox.ts         分区命中盒
  sim/ai/tactics.ts     进攻方案、站位、集结与转点
  sim/ai/bot.ts         AI 状态机：索敌、瞄准误差、压枪、点射节奏、寻路
  render/               three.js：关卡网格与 AO 烘焙、骨架 IK、手持模型、特效
  engine/game.ts        主循环：输入 → 模拟 → 事件 → 渲染 → HUD
  engine/audio.ts       Web Audio 合成
  engine/store.ts       React 与引擎之间的外部 store
  ui/                   HUD、小地图、菜单
```

三条数据通路：

1. **物理**：固定 64Hz 步进，不依赖 DOM / three / React，所以能在 Node 里整场回放。玩家和 AI 产出同一种 `Cmd`，走同一套移动与开火代码。
2. **渲染**：每个 rAF 在上一 tick 与当前 tick 之间插值；鼠标视角不等 tick，逐帧直接生效。一次性事件（开火、命中、爆炸）由模拟层排队，每帧取出后分发给特效、音频和 HUD。
3. **React**：引擎以约 15Hz 写入 HUD 快照，组件用 `useSyncExternalStore` 按需订阅。准星间距和小地图每帧变化，直接读引擎，不经过 React。

## 扩展武器

在 `sim/weapons.ts` 加一条 `WeaponDef`，在 `render/weaponMeshes.ts` 加造型，在 `engine/audio.ts` 加音色参数，在 `ui/icons.tsx` 加图标。`WeaponId` 是联合类型，漏掉任何一处都会编译报错。
