import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Game, Settings, Team } from "./game";
import { blocks, sites, zone } from "./map";
import { arms } from "./arms";
import { createView } from "./view";
import "./style.css";

function radar(canvas: HTMLCanvasElement, g: Game) {
  const c = canvas.getContext("2d")!,
    p = g.me;
  c.setTransform(5, 0, 0, 5, 200, 200);
  c.fillStyle = "#18232be6";
  c.fillRect(-40, -40, 80, 80);
  c.fillStyle = "#858989";
  c.fillRect(-34, -31, 68, 62);
  for (const b of blocks) {
    c.fillStyle = b.kind === "crate" ? "#535c60" : "#30383f";
    c.fillRect(b.x - b.w / 2, b.z - b.d / 2, b.w, b.d);
    c.strokeStyle = "#c6c9c894";
    c.lineWidth = 0.21;
    c.strokeRect(b.x - b.w / 2, b.z - b.d / 2, b.w, b.d);
  }
  function dot(x: number, z: number, r: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, z, r, 0, Math.PI * 2);
    c.fill();
  }
  c.textAlign = "center";
  c.font = "bold 7px Arial";
  for (const s of sites) {
    dot(s.x, s.z, 4.8, "#73361ba8");
    c.fillStyle = "#ffbf51";
    c.fillText(s.name, s.x, s.z + 2.4);
  }
  c.save();
  c.translate(p.x, p.z);
  c.rotate(-p.yaw);
  c.fillStyle = "#fff8de44";
  c.beginPath();
  c.moveTo(0, 0);
  c.arc(0, 0, 16, -2.26, -0.88);
  c.fill();
  c.restore();
  for (const a of g.actors) {
    if (a === p || !a.hp) continue;
    const ally = p.team === a.team;
    if (
      !ally &&
      !g.actors.some((b) => b.hp && b.team === p.team && g.visible(b, a))
    )
      continue;
    dot(a.x, a.z, 1.95, "#161f2d");
    dot(a.x, a.z, 1.43, ally ? "#67e9ff" : "#ff5040");
  }
  c.fillStyle = g.planted ? "#ff422d" : "#ffc042";
  c.fillRect(g.bomb.x - 1.28, g.bomb.z - 1.28, 2.56, 2.56);
  c.save();
  c.translate(p.x, p.z);
  c.rotate(-p.yaw);
  c.fillStyle = "#fff";
  c.strokeStyle = "#212427";
  c.lineWidth = 0.48;
  c.beginPath();
  c.moveTo(0, -3);
  c.lineTo(2.4, 2.35);
  c.lineTo(0, 1.4);
  c.lineTo(-2.4, 2.35);
  c.closePath();
  c.stroke();
  c.fill();
  c.restore();
}
const defaults: Settings = {
  side: "T",
  primary: 0,
  pistol: false,
  eagle: false,
  carry: false,
};
function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    health: "M8 2H16V8H22V16H16V22H8V16H2V8H8Z",
    armor: "M12 1L22 5V12Q21 19 12 23Q3 19 2 12V5ZM12 5V19Q18 15 18 11V7Z",
    settings:
      "M2 5H6V3H9V5H22V8H9V10H6V8H2ZM2 16H14V14H17V16H22V19H17V21H14V19H2Z",
    play: "M6 3L21 12L6 21Z",
    head: "M3 12V9A9 8 0 0 1 21 9V12L18 15V20H15V17H14V20H11V17H10V20H6V15ZM6 10V13H10V10ZM14 10V13H18V10Z",
  };
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Silhouette({ id }: { id: number }) {
  return (
    <svg width="102" height="32" viewBox="0 0 120 36" fill="currentColor">
      <path
        d={
          id === 6
            ? "M6 22L70 12V8H74V12H112V22H74V26H70V22Z"
            : id > 2
              ? "M31 5H88V15L80 17L86 34H71L66 19H52V15H31Z"
              : "M2 11H14L17 5H19V11H32V8H53L57 6H83V11H92L114 8V26L92 17H81L85 29H77L70 17H63Q62 27 52 34L43 29Q52 24 52 17H31V15H2Z"
        }
      />
      {id === 2 && <path d="M43 0H81V5H67V8H56V5H43Z" />}
    </svg>
  );
}
function App() {
  const canvas = useRef<HTMLCanvasElement>(null),
    map = useRef<HTMLCanvasElement>(null);
  const [g] = useState(() => new Game({ ...defaults }));
  const [, tick] = useState(0),
    [running, run] = useState(false),
    [config, configure] = useState(false),
    [opts, set] = useState({ ...defaults });
  const [started, start] = useState(false),
    [error, fail] = useState("");
  const active = useRef(false);
  function play() {
    const el = canvas.current!;
    g.sound.start();
    const fallback = () => {
      active.current = true;
      run(true);
      el.focus();
    };
    try {
      el.requestPointerLock()?.catch(fallback);
    } catch {
      fallback();
    }
    start(true);
    configure(false);
  }
  useEffect(() => {
    const el = canvas.current!;
    let view: ReturnType<typeof createView>;
    try {
      view = createView(el, g);
    } catch (e) {
      fail("WebGL 2 初始化失败，请启用硬件加速");
      console.error(e);
      return;
    }
    const ac = new AbortController(),
      signal = ac.signal;
    function pause() {
      active.current = false;
      run(false);
      g.keys.clear();
      g.firing = false;
    }
    document.addEventListener(
      "pointerlockchange",
      () => {
        if (document.pointerLockElement === el) {
          active.current = true;
          run(true);
        } else pause();
      },
      { signal },
    );
    window.addEventListener(
      "blur",
      () => {
        pause();
        if (document.pointerLockElement) document.exitPointerLock();
      },
      { signal },
    );
    window.addEventListener(
      "keydown",
      (e) => {
        const k = e.code;
        if (!active.current) return;
        if (k === "Escape") {
          pause();
          document.exitPointerLock();
          return;
        }
        e.preventDefault();
        g.keys.add(k);
        if (e.repeat) return;
        if (k === "KeyR") g.reload(g.me);
        if (k === "KeyF") g.take();
        if (/^Digit[123]$/.test(k)) g.switch(+k[5] - 1);
      },
      { signal },
    );
    window.addEventListener("keyup", (e) => g.keys.delete(e.code), { signal });
    window.addEventListener(
      "mousemove",
      (e) => {
        if (!active.current || !g.me.hp || g.reason) return;
        const speed = g.scope ? 0.00067 : 0.0023;
        g.me.yaw -= e.movementX * speed;
        g.me.pitch = Math.max(
          -1.48,
          Math.min(1.48, g.me.pitch - e.movementY * speed),
        );
      },
      { signal },
    );
    window.addEventListener(
      "mousedown",
      (e) => {
        if (!active.current || !g.me.hp) return;
        if (e.button === 0) {
          g.firing = true;
          if (!g.reason) g.shoot(g.me);
        }
        if (e.button === 2 && g.me.gun.id === 2 && !g.me.reload) {
          g.scope = !g.scope;
          g.sound.play("scope");
        }
      },
      { signal },
    );
    window.addEventListener(
      "mouseup",
      (e) => {
        if (e.button === 0) g.firing = false;
      },
      { signal },
    );
    window.addEventListener("contextmenu", (e) => e.preventDefault(), {
      signal,
    });
    let last = performance.now(),
      frame = 0,
      acc = 0,
      hud = 0,
      dirty = true;
    window.addEventListener("resize", () => (dirty = true), { signal });
    const loop = (now: number) => {
      if (active.current) {
        acc += Math.min(0.16, (now - last) / 1000);
        while (acc >= 1 / 60) {
          g.update(1 / 60);
          acc -= 1 / 60;
        }
        dirty = true;
      }
      if (dirty) {
        view.draw();
        dirty = false;
      }
      if (now - hud > 35 || !hud) {
        tick((v) => v + 1);
        radar(map.current!, g);
        hud = now;
      }
      last = now;
      frame = requestAnimationFrame(loop);
    };
    loop(last);
    return () => {
      ac.abort();
      cancelAnimationFrame(frame);
      view.dispose();
      void g.sound.ctx?.close();
    };
  }, [g]);
  const a = g.me,
    gun = a.gun,
    id = gun.id,
    seconds = Math.max(0, Math.ceil(g.clock));
  const team = (side: Team) => (
    <div className={"side " + side}>
      <span>{side}</span>
      <div className="pips">
        {g.actors
          .filter((b) => b.team === side)
          .map((b) => (
            <i className={b.hp ? "" : "dead"} key={b.id} />
          ))}
      </div>
      <strong>{g.score[side]}</strong>
    </div>
  );
  const choice = <K extends keyof Settings>(
    key: K,
    value: Settings[K],
    label: string,
  ) => (
    <button
      key={label}
      className={opts[key] === value ? "on" : ""}
      onClick={() => set({ ...opts, [key]: value })}
    >
      {label}
    </button>
  );
  return (
    <main>
      <canvas id="world" ref={canvas} tabIndex={0} />
      <div className="shade" />
      {g.scope && <div className="scope" />}
      {g.hurt > 0 && <div className="ouch" style={{ opacity: g.hurt * 3 }} />}
      <section className="radar">
        <canvas width="400" height="400" ref={map} />
        <b>N</b>
        <div>{zone(a)}</div>
      </section>
      <header>
        {team("T")}
        <div className={"clock " + (g.planted || seconds <= 10 ? "alert" : "")}>
          <b>
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
          </b>
          <small>
            {g.planted
              ? "C4 已安放"
              : "回合 " + String(g.round).padStart(2, "0")}
          </small>
        </div>
        {team("CT")}
      </header>
      {!running && (
        <div className="brand">
          <svg width="42" height="32" viewBox="0 0 44 32" fill="#ffbf43">
            <path d="M0 30L20 1H29L9 30ZM14 30L30 7L35 14L24 30ZM29 30L38 18L44 30Z" />
          </svg>
          <div>
            SIROCCO<small>烈 风 行 动　/　5 V 5</small>
          </div>
        </div>
      )}
      <aside>
        {g.feed.map((e, i) => (
          <div key={i}>
            <b className={e.a.team}>{e.a.name}</b>
            <Silhouette id={e.id} />
            {e.head && <Icon name="head" />}
            <b className={e.b.team}>{e.b.name}</b>
          </div>
        ))}
      </aside>
      {!g.scope && !!a.hp && (
        <div className="cross">
          {[0, 90, 180, 270].map((r) => (
            <i
              key={r}
              style={{
                transform:
                  "rotate(" +
                  r +
                  "deg) translateY(-" +
                  (8 + a.heat * 264) +
                  "px)",
              }}
            />
          ))}
        </div>
      )}
      {g.hit > 0 && (
        <div className={"hit " + (g.kill > 0 ? "alert" : "")}>×</div>
      )}
      <div className="vitals">
        {[a.hp, a.armor].map((n, i) => (
          <div key={i}>
            <Icon name={i ? "armor" : "health"} />
            {n}
            <i>
              <em style={{ width: n + "%" }} />
            </i>
          </div>
        ))}
      </div>
      <div className="ammo">
        <div>
          <Silhouette id={id} />
          <b>{arms[id].name}</b>
        </div>
        {id !== 6 && (
          <span className={gun.ammo <= 5 ? "alert" : ""}>
            {gun.ammo}
            <small> /　{gun.reserve}</small>
          </span>
        )}
        <div className="slots">
          {a.guns.map(
            (w, i) =>
              w && (
                <i key={i} className={a.slot === i ? "sel" : ""}>
                  {i + 1}
                </i>
              ),
          )}
        </div>
      </div>
      {running && (
        <>
          <div className="notice">
            {g.reason ? (
              <>
                <strong className={g.winner}>{g.winner} 胜利</strong>
                {g.reason} · {Math.ceil(g.pause)} 秒后开始
              </>
            ) : !a.hp ? (
              "你已阵亡　按 F 接管队友"
            ) : a.reload ? (
              "正在换弹…"
            ) : g.action(a) ? (
              "停下并长按 E " + (g.planted ? "拆除 C4" : "安放 C4")
            ) : g.carrier === a ? (
              "携带 C4 · 前往 A / B 点"
            ) : (
              ""
            )}
            {a.progress > 0 && (
              <progress value={a.progress} max={g.action(a)} />
            )}
          </div>
          <footer>
            1 / 2 / 3　切换武器　　R　换弹　　E　互动　　Esc　暂停
          </footer>
        </>
      )}
      {!running && !config && (
        <section className="launch">
          {error || (
            <>
              <div className="buttons">
                <button className="play" onClick={play}>
                  <Icon name="play" />
                  {started ? "继续战斗" : "进入战斗"}
                </button>
                <button
                  title="对局设置"
                  aria-label="对局设置"
                  onClick={() => configure(true)}
                >
                  <Icon name="settings" />
                </button>
              </div>
              <p>
                <kbd>WASD</kbd> 移动　 <kbd>空格</kbd> 跳跃　 <kbd>左键</kbd>{" "}
                射击　 <kbd>右键</kbd> 开镜
              </p>
            </>
          )}
        </section>
      )}
      {config && (
        <section className="modal">
          <article>
            <h2>
              对局设置<button onClick={() => configure(false)}>×</button>
            </h2>
            <label>阵营</label>
            <div>
              <button
                className={opts.side === "T" ? "on" : ""}
                onClick={() => set({ ...opts, side: "T", primary: 0 })}
              >
                T　进攻
              </button>
              <button
                className={opts.side === "CT" ? "on" : ""}
                onClick={() => set({ ...opts, side: "CT", primary: 1 })}
              >
                CT　防守
              </button>
            </div>
            {opts.side === "T" && (
              <>
                <label>开局携带 C4</label>
                <div>
                  {choice("carry", false, "AI 队友")}
                  {choice("carry", true, "自己")}
                </div>
              </>
            )}
            <label>首回合</label>
            <div>
              {choice("pistol", false, "全装局")}
              {choice("pistol", true, "手枪局")}
            </div>
            <label>全装局主武器</label>
            <div>
              {[0, 1, 2].map((i) => choice("primary", i, arms[i].name))}
            </div>
            <label>全装局副武器</label>
            <div>
              {choice("eagle", false, opts.side === "T" ? "Glock" : "USP")}
              {choice("eagle", true, "沙鹰")}
            </div>
            <p>
              手枪局全员仅配默认手枪、刀，无护甲。第二回合起使用全装配置。阵亡后按
              F 接管队友。
            </p>
            <button
              className="play"
              onClick={() => {
                g.options = { ...opts };
                g.round = 1;
                g.score = { T: 0, CT: 0 };
                g.reset();
                play();
              }}
            >
              开始新对局
            </button>
          </article>
        </section>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
