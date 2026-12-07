import { installDom } from "/workspace/harness/dom";
installDom();
const { makeSuit } = await import("/workspace/src/skins");

function dump(label: string, canvas: { getContext(k: string): unknown }, x0: number, y0: number) {
  console.log("--- " + label + " ---");
  const ctx = canvas.getContext("2d") as { getImageData(x: number, y: number, w: number, h: number): { data: Uint8ClampedArray } };
  const img = ctx.getImageData(x0, y0, 8, 8);
  for (let y = 0; y < 8; y++) {
    let row = "";
    for (let x = 0; x < 8; x++) {
      const i = (y * 8 + x) * 4;
      const r = img.data[i]!, g = img.data[i + 1]!, b = img.data[i + 2]!, a = img.data[i + 3]!;
      const sum = r + g + b;
      row += a < 100 ? "." : sum > 560 ? "#" : sum > 300 ? "+" : sum > 120 ? "o" : "X";
    }
    console.log(row);
  }
}

const suit = makeSuit({ visor: "dark", flag: true });
dump("zhang dark visor (head front)", suit.skin.canvas as never, 8, 8);

const crowd = makeSuit({ visor: "gold" });
dump("crowd gold visor (head front)", crowd.skin.canvas as never, 8, 8);

crowd.set({ visor: "clear" });
dump("crowd cleared (head front)", crowd.skin.canvas as never, 8, 8);

const body = await import("/workspace/src/skins");
const zb = body.makeZhangBody();
dump("zhang face (body head front)", zb.canvas as never, 8, 8);
