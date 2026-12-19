import { createSkin, type Skin, type SkinPainter, type FaceName, type PartName } from "@agentbench/voxel-kit";

/**
 * All facial features, insignia, seams, hair and helmet visors are painted as
 * texels on 64x64 sheets. Never any protruding geometry on faces.
 */

const FACES: FaceName[] = ["front", "back", "left", "right", "top", "bottom"];
const BODY_PARTS: PartName[] = ["head", "torso", "armR", "armL", "legR", "legL"];

function baseBody(p: SkinPainter, skinTone: string, hairColor: string, hairStyle: "crew" | "grey" | "short" = "short"): void {
  for (const part of BODY_PARTS) p.fill(part, "all", skinTone);
  p.fill("head", "all", skinTone);
  // hair on top, back and sides
  p.fill("head", "top", hairColor);
  p.fill("head", "back", hairColor);
  for (const side of ["left", "right"] as FaceName[]) {
    p.rect("head", side, 0, 0, 8, 2, hairColor);
    p.rect("head", side, 0, 2, hairStyle === "crew" ? 2 : 3, 3, hairColor);
  }
  p.rect("head", "front", 0, 0, 8, 1, hairColor);
  p.px("head", "front", 0, 1, hairColor);
  p.px("head", "front", 7, 1, hairColor);
  if (hairStyle === "grey") {
    // silver temples & thinning grey crown streaks
    p.rect("head", "left", 2, 2, 2, 3, "#9c978d");
    p.rect("head", "right", 4, 2, 2, 3, "#9c978d");
    p.rect("head", "top", 2, 2, 4, 4, "#8a867e");
  }
}

interface FaceOpts {
  skin: string;
  brow: string;
  hair: string;
  eye?: string;
  mood: "calm" | "smile" | "stern" | "laugh" | "shocked" | "shout" | "glasses" | "blink";
  wrinkles?: boolean;
  mustache?: boolean;
}

function paintFace(p: SkinPainter, o: FaceOpts): void {
  p.fill("head", "front", o.skin);
  p.rect("head", "front", 0, 0, 8, 1, o.hair);
  // subtle cheek warmth
  p.px("head", "front", 0, 5, shade(o.skin, 1.05));
  p.px("head", "front", 7, 5, shade(o.skin, 1.05));

  const eyeWhite = "#d5cebe";
  const pupil = "#241c17";

  if (o.mood === "laugh") {
    // curved happy closed eyes ^ ^
    p.px("head", "front", 1, 4, o.brow); p.px("head", "front", 2, 3, o.brow);
    p.px("head", "front", 5, 3, o.brow); p.px("head", "front", 6, 4, o.brow);
  } else {
    const browY = (o.mood === "shocked" || o.mood === "shout") ? 1 : 2;
    p.rect("head", "front", 1, browY, 2, 1, o.brow);
    p.rect("head", "front", 5, browY, 2, 1, o.brow);
    if (o.mood === "stern") {
      // slightly angled brow inner pixels for gravitas
      p.px("head", "front", 2, 3, o.brow); // keep separated from eye at y=4? leave clear: remove via skin below
      p.px("head", "front", 2, 3, o.skin);
      p.px("head", "front", 5, 3, o.skin);
    }
    if (o.mood === "shocked" || o.mood === "shout") {
      p.rect("head", "front", 1, 3, 2, 2, eyeWhite);
      p.rect("head", "front", 5, 3, 2, 2, eyeWhite);
      p.px("head", "front", 2, 4, pupil);
      p.px("head", "front", 5, 4, pupil);
    } else if (o.mood === "glasses") {
      // bronze reading glasses frames with clear lenses
      const frame = "#5a442c";
      p.px("head", "front", 0, 4, frame);
      p.px("head", "front", 3, 4, frame);
      p.px("head", "front", 4, 4, frame);
      p.px("head", "front", 7, 4, frame);
      p.px("head", "front", 3, 3, frame); p.px("head", "front", 4, 3, frame);
      p.px("head", "front", 1, 4, eyeWhite); p.px("head", "front", 2, 4, pupil);
      p.px("head", "front", 5, 4, pupil); p.px("head", "front", 6, 4, eyeWhite);
    } else {
      p.px("head", "front", 1, 4, eyeWhite); p.px("head", "front", 2, 4, pupil);
      p.px("head", "front", 5, 4, pupil); p.px("head", "front", 6, 4, eyeWhite);
    }
  }

  // single subtle nose shadow pixel centred at y=5
  p.px("head", "front", 3, 5, shade(o.skin, 0.9));

  // mouth at row y=6/7 cleanly below nose
  const lipDark = "#7e4839";
  if (o.mood === "smile") {
    p.rect("head", "front", 3, 6, 2, 1, lipDark);
    p.px("head", "front", 2, 6, shade(o.skin, 0.85));
    p.px("head", "front", 5, 6, shade(o.skin, 0.85));
  } else if (o.mood === "laugh") {
    p.rect("head", "front", 2, 6, 4, 2, "#4c221b");
    p.rect("head", "front", 3, 6, 2, 1, "#f0ebe0");
  } else if (o.mood === "shocked") {
    p.rect("head", "front", 3, 6, 2, 2, "#3c1b18");
  } else if (o.mood === "shout") {
    p.rect("head", "front", 2, 6, 4, 2, "#381412");
    p.rect("head", "front", 3, 6, 2, 1, "#e8e0d5");
  } else if (o.mood === "stern") {
    p.rect("head", "front", 2, 6, 4, 1, "#5c3026");
  } else {
    p.rect("head", "front", 3, 6, 2, 1, lipDark);
  }
  if (o.wrinkles) {
    p.px("head", "front", 0, 5, shade(o.skin, 0.86));
    p.px("head", "front", 7, 5, shade(o.skin, 0.86));
    p.px("head", "front", 1, 1, shade(o.skin, 0.9));
  }
}

function shade(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * k));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * k));
  const b = Math.min(255, Math.round((n & 255) * k));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}


function carveBareHands(p: SkinPainter): void {
  for (const arm of ["armR", "armL"] as PartName[]) {
    for (const f of ["front", "back", "left", "right"] as FaceName[]) {
      p.erase(arm, f, 0, 10, 4, 2);
    }
  }
}

function paintPantsShoes(p: SkinPainter, pants: string, shoe: string): void {
  for (const leg of ["legR", "legL"] as PartName[]) {
    p.fill(leg, "all", pants);
    p.rect(leg, "front", 0, 10, 4, 2, shoe);
    p.rect(leg, "front", 0, 10, 4, 2, shoe);
    p.rect(leg, "left", 0, 10, 4, 2, shoe);
    p.rect(leg, "right", 0, 10, 4, 2, shoe);
    p.rect(leg, "back", 0, 10, 4, 2, shoe);
    p.fill(leg, "bottom", "#0d0d0f");
    p.grain(leg, ["front", "back", "left", "right"], 0.06, 12);
  }
}

function paintUniformSleeves(p: SkinPainter, coat: string, cuff: string): void {
  for (const arm of ["armR", "armL"] as PartName[]) {
    p.fill(arm, "all", coat);
    p.rect(arm, "front", 0, 10, 4, 2, cuff);
    p.grain(arm, "all", 0.05, 21);
  }
}

// ============================================================================
// ZHANG BEIHAI — body & military clothes
// ============================================================================
export function makeZhangBody(mood: "calm" | "smile" | "stern" | "glasses"): Skin {
  return createSkin((p) => {
    const skin = "#c08a64";
    baseBody(p, skin, "#252930", "crew");
    paintFace(p, { skin, brow: "#1c1a18", hair: "#1a1c20", mood });
    // neck shadow
    p.rect("torso", "top", 0, 0, 8, 4, shade(skin, 0.85));
    paintPantsShoes(p, "#182330", "#111114");
  });
}

export function makeZhangUniform(): Skin {
  return createSkin((p) => {
    const coat = "#1f2f42"; // deep navy space-force service uniform
    const coatDark = "#182637";
    const gold = "#c9a24b";
    p.fill("torso", "all", coat);
    p.rect("torso", "front", 0, 0, 8, 1, coatDark); // collar band
    p.px("torso", "front", 3, 1, "#d5dbe2");
    p.px("torso", "front", 4, 1, "#d5dbe2");
    // placket + brass buttons
    p.rect("torso", "front", 3, 2, 1, 10, coatDark);
    for (let y = 3; y <= 10; y += 3) p.px("torso", "front", 4, y, gold);
    // chest name badge & service ribbon pixels
    p.rect("torso", "front", 1, 3, 2, 1, "#8e3030");
    p.rect("torso", "front", 5, 3, 2, 1, "#c9b88a");
    p.rect("torso", "front", 5, 4, 2, 1, "#3a5a80");
    // pockets seams
    p.rect("torso", "front", 1, 6, 2, 2, coatDark);
    p.rect("torso", "front", 5, 6, 2, 2, coatDark);
    // belt
    p.rect("torso", "front", 0, 10, 8, 2, "#12181f");
    p.rect("torso", "back", 0, 10, 8, 2, "#12181f");
    p.rect("torso", "left", 0, 10, 4, 2, "#12181f");
    p.rect("torso", "right", 0, 10, 4, 2, "#12181f");
    p.rect("torso", "front", 3, 10, 2, 2, gold);
    // back seam
    p.rect("torso", "back", 4, 1, 1, 9, coatDark);
    p.grain("torso", "all", 0.05, 31);

    // shoulder boards on upper sleeves
    for (const arm of ["armR", "armL"] as PartName[]) {
      p.fill(arm, "all", coat);
      p.rect(arm, "top", 0, 0, 4, 4, coatDark);
      p.rect(arm, "front", 0, 0, 4, 2, "#2c3e52");
      p.rect(arm, "front", 1, 0, 2, 1, gold); // rank bar pixel
      p.px(arm, "front", 2, 1, gold);
      p.rect(arm, "back", 0, 0, 4, 2, "#2c3e52");
      // sleeve flag / insignia patch
      p.rect(arm, "left", 1, 4, 2, 2, "#9b2c2c");
      p.rect(arm, "right", 1, 4, 2, 2, "#9b2c2c");
      p.grain(arm, "all", 0.05, 32);
    }
    carveBareHands(p);
    // pants & shoes drawn on clothes too so full uniform is one layer
    paintPantsShoes(p, "#182535", "#0e1014");
  }, { transparent: true });
}

// ============================================================================
// COLLECTOR — ruddy, cheerful, grey temples, reading glasses, knitted vest
// ============================================================================
export function makeCollectorBody(mood: "glasses" | "laugh" | "shocked" | "smile"): Skin {
  return createSkin((p) => {
    const skin = "#d49b73";
    baseBody(p, skin, "#5b5852", "grey");
    paintFace(p, { skin, brow: "#8c877e", hair: "#5b5852", mood, wrinkles: true });
    p.fill("torso", "all", "#c8bfa8"); // shirt under vest
  });
}

export function makeCollectorClothes(): Skin {
  return createSkin((p) => {
    const vest = "#5a4a36"; // warm brown tweed/wool waistcoat
    const shirt = "#cfc7b2";
    p.fill("torso", "all", vest);
    // V-neck shirt & collar
    p.rect("torso", "front", 3, 0, 2, 2, shirt);
    p.rect("torso", "front", 2, 0, 1, 1, shirt);
    p.rect("torso", "front", 5, 0, 1, 1, shirt);
    p.px("torso", "front", 3, 2, shirt); p.px("torso", "front", 4, 2, shirt);
    p.px("torso", "front", 3, 3, shirt);
    // buttons & pockets
    for (let y = 4; y < 10; y += 2) p.px("torso", "front", 4, y, "#2d2418");
    p.rect("torso", "front", 1, 6, 2, 2, "#4c3e2c");
    p.rect("torso", "front", 5, 6, 2, 2, "#4c3e2c");
    // knitted vertical ribs texture
    for (let x = 0; x < 8; x += 2) p.rect("torso", "back", x, 0, 1, 12, "#524330");
    p.grain("torso", "all", 0.08, 41);
    // shirt sleeves with rolled cuffs
    for (const arm of ["armR", "armL"] as PartName[]) {
      p.fill(arm, "all", shirt);
      // vest shoulder cap (sleeveless waistcoat)
      p.rect(arm, "top", 0, 0, 4, 4, vest);
      p.rect(arm, "front", 0, 0, 4, 2, vest);
      p.rect(arm, "front", 0, 10, 4, 2, "#a89e86");
      p.grain(arm, "all", 0.06, 42);
    }
    carveBareHands(p);
    paintPantsShoes(p, "#3d3f44", "#231d18");
  }, { transparent: true });
}

// ============================================================================
// CHANG WEISI — general officer in cold blue office
// ============================================================================
export function makeChangBody(): Skin {
  return createSkin((p) => {
    const skin = "#be8865";
    baseBody(p, skin, "#464542", "crew");
    paintFace(p, { skin, brow: "#3a3834", hair: "#464542", mood: "stern", wrinkles: true });
  });
}
export function makeChangUniform(): Skin {
  return createSkin((p) => {
    const coat = "#253447";
    const gold = "#d4af55";
    p.fill("torso", "all", coat);
    p.rect("torso", "front", 0, 0, 8, 1, "#1a2636");
    p.rect("torso", "front", 3, 1, 2, 1, "#d8dde5");
    p.rect("torso", "front", 3, 2, 1, 9, "#1b2838");
    for (let y = 3; y <= 9; y += 3) p.px("torso", "front", 4, y, gold);
    // general collar insignia (gold pine/leaf pixels)
    p.rect("torso", "front", 1, 1, 2, 2, gold);
    p.rect("torso", "front", 5, 1, 2, 2, gold);
    // medals row
    p.rect("torso", "front", 1, 4, 3, 1, "#b33a32");
    p.rect("torso", "front", 1, 5, 3, 1, gold);
    p.rect("torso", "front", 0, 10, 8, 2, "#121920");
    p.rect("torso", "front", 3, 10, 2, 2, gold);
    p.grain("torso", "all", 0.05, 51);
    for (const arm of ["armR", "armL"] as PartName[]) {
      p.fill(arm, "all", coat);
      p.rect(arm, "top", 0, 0, 4, 4, "#182332");
      p.rect(arm, "top", 1, 1, 2, 2, gold); // general star shoulder board
      p.rect(arm, "front", 0, 0, 4, 1, gold);
      p.grain(arm, "all", 0.05, 52);
    }
    carveBareHands(p);
    paintPantsShoes(p, "#1c2a3b", "#0c0e12");
  }, { transparent: true });
}

// ============================================================================
// EVA SPACESUITS — helmet visor gold / transparent / cracked, right glove on/off
// ============================================================================
export interface SuitVariantOpts {
  visor: "gold" | "clear" | "cracked" | "crackedBlood" | "mirror";
  rightGloveOff?: boolean;
  accent?: "commander" | "civil" | "red" | "blue";
}

export function makeSuitClothes(opts: SuitVariantOpts): Skin {
  const white = "#e6eaee";
  const grey = "#c2cad3";
  const seam = "#9aa5b1";
  const accentColor =
    opts.accent === "commander" ? "#9e2f2f" :
    opts.accent === "blue" ? "#2c5d9e" :
    opts.accent === "red" ? "#b53b2e" : "#4a6580";

  return createSkin((p) => {
    // torso fabric & chest control module painted as texels
    p.fill("torso", "all", white);
    p.grain("torso", "all", 0.05, 61);
    // ribbed folds on sides/back
    for (let y = 2; y < 11; y += 3) {
      p.rect("torso", "back", 0, y, 8, 1, grey);
      p.rect("torso", "left", 0, y, 4, 1, grey);
      p.rect("torso", "right", 0, y, 4, 1, grey);
    }
    // chest life-support control box (painted, flat!)
    p.rect("torso", "front", 1, 4, 6, 4, "#6e7c8c");
    p.rect("torso", "front", 2, 5, 2, 2, "#2c3644");
    p.px("torso", "front", 5, 5, "#c9483c");
    p.px("torso", "front", 6, 5, "#3c9e58");
    p.px("torso", "front", 5, 6, "#d8b84a");
    p.px("torso", "front", 6, 6, "#4a8ec4");
    // collar ring (metal seal)
    p.rect("torso", "front", 0, 0, 8, 1, "#7f8a96");
    p.rect("torso", "back", 0, 0, 8, 1, "#7f8a96");
    // waist safety belt
    p.rect("torso", "front", 0, 10, 8, 2, "#8b97a4");
    p.rect("torso", "back", 0, 10, 8, 2, "#8b97a4");
    p.rect("torso", "front", 3, 10, 2, 2, "#d4dde6");

    // arms with flag patch & hoses; gloves at ends
    for (const arm of ["armR", "armL"] as PartName[]) {
      p.fill(arm, "all", white);
      p.grain(arm, "all", 0.05, 62);
      p.rect(arm, "front", 0, 4, 4, 1, accentColor); // upper arm stripe
      p.rect(arm, "front", 0, 5, 4, 1, accentColor);
      p.rect(arm, "left", 1, 3, 2, 2, "#bf2d2d"); // flag patch
      p.px(arm, "left", 1, 3, "#e8c84a");
      p.rect(arm, "right", 1, 3, 2, 2, "#bf2d2d");
      if (arm === "armR" && opts.rightGloveOff) {
        // bare pressure glove removed: thin work-liner glove at wrist down (muted blue-grey)
        p.rect(arm, "front", 0, 8, 4, 4, "#5c6d7e");
        p.rect(arm, "back", 0, 8, 4, 4, "#5c6d7e");
        p.rect(arm, "left", 0, 8, 4, 4, "#5c6d7e");
        p.rect(arm, "right", 0, 8, 4, 4, "#5c6d7e");
        // exposed metal ring on wrist (texels)
        p.rect(arm, "front", 0, 8, 4, 1, "#c4ccd4");
      } else {
        // EVA glove with grey palm & knuckle ribs
        p.rect(arm, "front", 0, 8, 4, 4, "#b9c3cd");
        p.rect(arm, "back", 0, 8, 4, 4, white);
        p.rect(arm, "left", 0, 8, 4, 4, "#c6d0da");
        p.rect(arm, "right", 0, 8, 4, 4, "#c6d0da");
        p.rect(arm, "front", 0, 9, 4, 1, seam);
      }
    }
    // legs
    paintPantsSuit(p, white, grey, accentColor);

    // helmet shell on head: white outer shell, visor per mode
    for (const f of FACES) p.fill("head", f, white);
    p.grain("head", ["left", "right", "back", "top"], 0.04, 63);
    // side helmet lights / comm modules painted on sides
    p.rect("head", "left", 2, 3, 2, 2, "#7d8b99");
    p.rect("head", "right", 4, 3, 2, 2, "#7d8b99");
    p.rect("head", "front", 0, 0, 8, 1, grey);
    p.rect("head", "front", 0, 7, 8, 1, "#7f8a96");
    p.rect("head", "front", 0, 1, 1, 6, white);
    p.rect("head", "front", 7, 1, 1, 6, white);

    if (opts.visor === "gold" || opts.visor === "mirror") {
      // gold-tinted reflective visor
      for (let y = 1; y <= 6; y++) {
        for (let x = 1; x <= 6; x++) {
          const k = (x + y) / 13;
          const c = opts.visor === "gold"
            ? (k > 0.72 ? "#f3c266" : k > 0.5 ? "#c58a32" : k > 0.32 ? "#8f5c1e" : "#5c3b16")
            : (k > 0.68 ? "#9fb6c8" : k > 0.45 ? "#58738c" : "#283c52");
          p.px("head", "front", x, y, c);
        }
      }
      // diagonal specular streak
      p.px("head", "front", 2, 4, "#fff0c8"); p.px("head", "front", 3, 3, "#fff0c8");
      p.px("head", "front", 4, 2, "#fff0c8"); p.px("head", "front", 1, 5, "#ffe4a0");
    } else {
      // transparent visor: erase interior so body face shows through, paint only rim & specular glints
      p.erase("head", "front", 1, 0, 6, 7);
      // thin inner seal edge
      p.px("head", "front", 1, 1, "#d5dde6");
      p.px("head", "front", 6, 1, "#d5dde6");
      if (opts.visor === "cracked" || opts.visor === "crackedBlood") {
        // impact crack web from point (4,3)
        const crackCol = "#f4f8ff";
        const lines: Array<[number, number][]> = [
          [[4,3],[3,3],[2,2],[1,2],[1,1]],
          [[4,3],[5,2],[6,1],[6,1]],
          [[4,3],[5,4],[6,5],[6,6]],
          [[4,3],[3,4],[2,5],[1,6]],
          [[4,3],[4,4],[4,5],[3,6]],
          [[4,3],[4,2],[3,1]],
          [[2,3],[1,4],[1,5]],
          [[5,4],[5,5],[6,5]],
        ];
        for (const seg of lines) for (const [x, y] of seg) p.px("head", "front", x, y, crackCol);
        // opaque white frost corner patches
        p.px("head", "front", 1, 1, "#e8f0ff"); p.px("head", "front", 6, 6, "#e8f0ff");
        if (opts.visor === "crackedBlood") {
          // internal blood spatter & frozen droplets on visor interior
          const blood = "#8e1f1c";
          p.px("head", "front", 3, 3, blood);
          p.px("head", "front", 4, 2, blood);
          p.px("head", "front", 5, 4, blood);
          p.px("head", "front", 2, 4, "#6d1614");
          p.rect("head", "front", 3, 4, 2, 1, "#a32620");
          p.px("head", "front", 5, 3, "#b3342c");
          p.px("head", "front", 2, 5, "#7a1a17");
          p.px("head", "front", 6, 2, "#8a201c");
          p.px("head", "front", 3, 5, "#7a1a17");
        }
      }
    }
  }, { transparent: true });
}

function paintPantsSuit(p: SkinPainter, white: string, grey: string, accent: string): void {
  for (const leg of ["legR", "legL"] as PartName[]) {
    p.fill(leg, "all", white);
    p.rect(leg, "front", 0, 4, 4, 1, grey);
    p.rect(leg, "front", 0, 8, 4, 1, grey);
    // knee reinforcement pad
    p.rect(leg, "front", 1, 5, 2, 2, "#aab5c2");
    // boot
    for (const f of ["front", "back", "left", "right"] as FaceName[]) p.rect(leg, f, 0, 10, 4, 2, "#737f8d");
    p.fill(leg, "bottom", "#3a434e");
    p.rect(leg, "back", 0, 3, 4, 1, accent);
    p.grain(leg, "all", 0.05, 64);
  }
}

export function makeAstronautBody(seed: number, mood: "calm" | "smile" | "laugh" | "shocked" | "shout"): Skin {
  const tones = ["#c8956f", "#d8a984", "#b5805b", "#e0b391", "#c48f6b", "#a97553"];
  const skins = tones[seed % tones.length];
  const hairs = ["#1f1d1b", "#3c2c20", "#151517", "#6b625a", "#2a241e", "#4e4a45"];
  const hair = hairs[seed % hairs.length];
  return createSkin((p) => {
    baseBody(p, skins, hair, seed % 3 === 0 ? "crew" : "short");
    paintFace(p, { skin: skins, brow: hair, hair, mood, wrinkles: seed % 4 === 0 });
  });
}
