import type { Team } from '../game/types.ts';

export default function StartScreen(props: { onPick: (team: Team) => void }): JSX.Element {
  return (
    <div className="startscreen">
      <h1>DUST2 <span>FPS</span></h1>
      <p className="subtitle">5v5 拆弹模式原型 · 程序化生成 · 无任何外部资源</p>
      <div className="teamselect">
        <button className="team-btn ct" onClick={() => props.onPick('CT')}>
          <b>加入 CT</b>
          <span>M4A4 / USP-S · 防守包点 · 拆除 C4</span>
        </button>
        <button className="team-btn t" onClick={() => props.onPick('T')}>
          <b>加入 T</b>
          <span>AK-47 / Glock · 推进下包 · 引爆 C4</span>
        </button>
      </div>
      <div className="controls-help">
        <div><b>WASD</b> 移动 · <b>空格</b> 跳跃 · <b>Shift</b> 静步 · <b>鼠标</b> 视角 / 左键开火</div>
        <div><b>1/2/3</b> 切换武器 · <b>R</b> 换弹 · <b>右键</b> AWP 开镜 · <b>E</b> 安放 / 拆除 C4</div>
        <div><b>G</b> 丢下 C4 · <b>Tab</b> 计分板 · 阵亡后 <b>点击</b> 切换观战 / <b>F</b> 接管队友</div>
      </div>
    </div>
  );
}
