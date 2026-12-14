# Dust II // Procedural Arena

一个不依赖任何外部模型、贴图或音频文件的 React 18 + TypeScript + three.js 第一人称射击原型。

## 运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

低性能设备可在地址后添加 `?quality=low` 关闭阴影并降低渲染分辨率。

## 操作

| 按键 | 功能 |
| --- | --- |
| WASD | 移动 |
| Space | 跳跃 / 阵亡后接管队友 |
| 鼠标左键 | 开火 / 近战攻击 |
| 鼠标右键 | AWP 开镜 |
| R | 换弹 |
| 1 / 2 / 3 | 主武器 / 副武器 / 匕首 |
| E（按住） | 安放 / 拆除 C4 |
| B | 购买菜单 |
| Q | 阵亡后切换观战队友 |
| Tab（按住） | 计分板 |
| Esc | 释放鼠标 / 关闭购买菜单 |

## 已实现系统

- 程序化 Dust II 核心地图：T/CT 出生点、A 大、A 点、中门与动态门体、猫道、B 洞、B 点。
- 固定 60 Hz 物理更新、AABB 碰撞、跳跃、低箱体落地与动态门碰撞。
- 独立头、躯干、双臂、双腿的程序化角色，CT/T 阵营外观区分。
- AK-47、M4A4、AWP、Glock、USP-S、Desert Eagle、匕首的数据驱动武器系统。
- 头 / 胸 / 腹 / 手臂 / 双腿 Hitbox、护甲减伤、后坐力与动态扩散。
- 标准手枪局、经济购买、先赢 5 回合、C4 携带 / 掉落 / 拾取 / 安放 / 拆除 / 爆炸。
- 5v5 AI：网格 A* 寻路、路径平滑、视野与遮挡判定、交战、下包、守包、拆包。
- 阵亡观战、队友切换与 bot 接管。
- React HUD、实时小地图、击杀播报、动态弹药、购买菜单、计分板。
- Web Audio 程序化武器、脚步、换弹、开镜、命中、C4 与爆炸音效。

## 结构

- `src/game/engine.ts`：全局状态、固定步长循环、物理、战斗、回合与 AI 状态机。
- `src/game/world.ts`：程序化地图、碰撞体、动态门与 LOS 遮挡。
- `src/game/navigation.ts`：导航网格与 A* 寻路。
- `src/game/models.ts`：角色、武器、第一人称手臂与 C4 几何模型。
- `src/game/weapons.ts`：武器数值与命中分区配置。
- `src/game/audio.ts`：Web Audio 程序化音效。
- `src/App.tsx`：React 界面、HUD、小地图与菜单。
