# DUST II // Protocol

一个完全由代码生成的浏览器 3D 第一人称 5v5 射击原型。使用 **React 18 + TypeScript + Vite + three.js**，不包含任何外部模型、贴图或音频文件。

## 启动

```bash
npm install
npm run dev
```

打开终端中显示的地址，点击 **DEPLOY TO DUST II**。浏览器会请求指针锁定；按 `Esc` 可暂停并释放鼠标。

```bash
npm run typecheck
npm run build
npm run preview
```

## 操作

| 按键 | 功能 |
| --- | --- |
| `WASD` | 移动 |
| 鼠标 | 转动视角 |
| 左键 | 开火 |
| 右键 | AWP 开镜 |
| `Space` | 跳跃 |
| `Shift` | 静步 |
| `R` | 换弹 |
| `1 / 2 / 3` | 主武器 / 副武器 / 近战 |
| `E` | 安放 / 拆除 C4 |
| `B` | 购买界面（第 2 回合起） |
| `Tab` | 计分板；死亡后切换存活队友 |
| `Esc` | 暂停 |

## 已实现系统

- **Dust2 程序化地图**：T/CT 出生点、A 大、A 点、中门、猫道、B 洞、B 点及相互连通的通道。
- **动态中门**：靠近时双扇门滑开，门体碰撞同步启用/禁用。
- **程序化角色**：独立的头、躯干、双臂、双腿、战术装备及持枪动作；CT/T 使用不同配色。
- **武器**：AK-47、M4A4、AWP、Glock-18、USP-S、Desert Eagle、Combat Knife；包含独立第一人称模型、弹匣、备弹、换弹、射速、扩散、后坐力和开镜。
- **Hitbox**：头、胸、腹、手臂、腿独立判定；爆头为胸部两倍伤害；护甲按比例减伤。
- **手枪局**：第 1 回合全员默认手枪、100 护甲、禁止购买。
- **C4 与回合**：持包者死亡掉包、T 拾取、A/B 点安放、40 秒倒计时、CT 拆除、爆炸/歼灭/拆弹/超时胜负、9 回合比赛。
- **5v5 AI**：网格 A* 寻路、视野与墙体遮挡、交战状态机、进攻下包、防守拆包、C4 回收。
- **观战**：玩家死亡后自动接管存活队友，可按 `Tab` 切换。
- **HUD**：生命/护甲、动态弹药、动态准星、击杀播报、计分板、小地图、C4 提示、回合结算。
- **程序化音效**：不同武器开火、换弹、脚步、开镜、命中、受伤、击杀、C4 安放/拆除/蜂鸣/爆炸。

## 架构

```text
src/
  game/
    engine.ts       # 固定步长模拟、回合、输入、AI、射击、渲染循环
    map.ts          # Dust2 几何、碰撞体、动态门、导航网格
    character.ts    # 程序化角色、武器模型、Hitbox 射线判定
    physics.ts      # AABB 碰撞、重力、跳跃、射线与视线
    weapons.ts      # 可扩展武器数据与伤害分区
    audio.ts        # Web Audio 程序化合成
    geometry.ts     # 静态刚体几何合并
    types.ts        # 引擎与 React 之间的数据契约
  components/
    GameCanvas.tsx  # three.js 生命周期挂载
    HUD.tsx         # 2D HUD、购买、计分板
    Minimap.tsx     # Canvas 小地图
  App.tsx           # 菜单、暂停、回合/比赛界面
```

游戏模拟以 `1/60s` 固定步长运行，React 仅以约 10Hz 订阅不可变快照，不参与逐帧物理或 AI 更新。
