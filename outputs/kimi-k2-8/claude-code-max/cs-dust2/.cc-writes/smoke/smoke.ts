// 冒烟测试：导入所有 three 依赖模块，捕捉语法/导入错误。
// 通过 node_modules/three stub 运行；不实例化 Game（需要 DOM）。
import './src/game/weapons.ts';
import './src/game/physics.ts';
import './src/game/map/layout.ts';
import './src/game/map/navgrid.ts';
import './src/game/round.ts';
import './src/game/store.ts';
import './src/game/entity.ts';
import './src/game/ai.ts';
import './src/game/audio.ts';
import './src/game/character.ts';
import './src/game/effects.ts';
import './src/game/viewmodel.ts';
import './src/game/game.ts';
console.log('SMOKE OK: all game modules imported');
