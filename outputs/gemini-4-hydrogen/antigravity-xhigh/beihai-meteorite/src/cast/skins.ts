import { createSkin, type FaceName, type PartName, type Skin, type SkinPainter } from "@agentbench/voxel-kit";

const SIDE_FACES: FaceName[] = ["front", "back", "left", "right"];

function rectSides(
  paint: SkinPainter,
  part: PartName,
  x: number,
  y: number,
  w: number,
  h: number,
  colour: string,
  includeCaps = false,
): void {
  for (const face of SIDE_FACES) {
    paint.rect(part, face, x, y, w, h, colour);
  }
  if (includeCaps) {
    paint.fill(part, ["top", "bottom"], colour);
  }
}

export interface CharacterSkins {
  zhangBody: Skin;
  zhangBodyOrbit: Skin;
  zhangOfficerClothes: Skin;
  zhangWorkClothes: Skin;
  zhangEvaFull: Skin;
  zhangEvaNoRightGlove: Skin;
  collectorBody: Skin;
  collectorClothes: Skin;
  delegateBodies: Skin[];
  delegateSuitGold: Skin;
  delegateSuitClear: Skin;
  delegateSuitCrackedBlood: Skin;
}

function paintHairAndFace(
  paint: SkinPainter,
  opts: {
    skin: string;
    skinShade: string;
    hair: string;
    hairHighlight: string;
    brow: string;
    pupil: string;
    mouth: string;
    hasStubble?: boolean;
    greyTemples?: boolean;
  },
): void {
  paint.fill("head", "all", opts.skin);
  // Jaw & side shading
  paint.rect("head", "front", 0, 6, 8, 2, opts.skinShade);
  paint.rect("head", "front", 0, 5, 1, 1, opts.skinShade);
  paint.rect("head", "front", 7, 5, 1, 1, opts.skinShade);
  // Hair cap
  paint.fill("head", "top", opts.hair);
  paint.fill("head", "back", opts.hair);
  paint.rect("head", "left", 0, 0, 8, 3, opts.hair);
  paint.rect("head", "right", 0, 0, 8, 3, opts.hair);
  paint.rect("head", "left", 5, 3, 3, 2, opts.hair);
  paint.rect("head", "right", 0, 3, 3, 2, opts.hair);
  paint.rect("head", "front", 0, 0, 8, 2, opts.hair);
  paint.px("head", "front", 0, 2, opts.hair);
  paint.px("head", "front", 7, 2, opts.hair);
  paint.rect("head", "top", 2, 1, 4, 2, opts.hairHighlight);

  if (opts.greyTemples) {
    paint.px("head", "left", 1, 2, "#b8bfc8");
    paint.px("head", "right", 6, 2, "#b8bfc8");
  }

  // Brows & crisp pixel eyes
  paint.rect("head", "front", 1, 3, 2, 1, opts.brow);
  paint.rect("head", "front", 5, 3, 2, 1, opts.brow);
  paint.px("head", "front", 1, 4, "#eef1f4");
  paint.px("head", "front", 2, 4, opts.pupil);
  paint.px("head", "front", 5, 4, opts.pupil);
  paint.px("head", "front", 6, 4, "#eef1f4");

  // Subtle nose bridge & mouth
  paint.rect("head", "front", 3, 5, 2, 1, opts.skinShade);
  paint.rect("head", "front", 3, 6, 2, 1, opts.mouth);

  if (opts.hasStubble) {
    paint.px("head", "front", 2, 7, "#82644f");
    paint.px("head", "front", 5, 7, "#82644f");
  }
}

function paintEvaSuitBase(
  paint: SkinPainter,
  opts: {
    visorMode: "gold" | "clear" | "cracked";
    rightGloveOn: boolean;
    stripeColor: string;
    patchColor: string;
  },
): void {
  const suitWhite = "#dbe2ea";
  const suitShadow = "#aeb9c6";
  const jointDark = "#2d3540";
  const packMetal = "#6c7886";

  // Helmet outer shell (head clothing is inflated +0.5px, framing face)
  paint.fill("head", "all", suitWhite);
  paint.rect("head", "top", 1, 1, 6, 6, "#e8edf2");
  paint.rect("head", "left", 1, 1, 5, 5, suitShadow);
  paint.rect("head", "right", 2, 1, 5, 5, suitShadow);
  paint.rect("head", "left", 2, 2, 3, 3, opts.stripeColor);
  paint.rect("head", "right", 3, 2, 3, 3, opts.stripeColor);
  paint.rect("head", "back", 1, 2, 6, 5, "#c4ceda");

  // Visor front window (6x5 centered on face, leaving 1px helmet rim)
  if (opts.visorMode === "gold") {
    paint.rect("head", "front", 1, 2, 6, 5, "#b97e24");
    paint.rect("head", "front", 2, 2, 4, 3, "#dba03c");
    paint.px("head", "front", 2, 2, "#ffe199");
    paint.px("head", "front", 3, 3, "#f7c768");
  } else if (opts.visorMode === "clear") {
    // Erase center visor texels so the painted face beneath shines through
    paint.erase("head", "front", 1, 2, 6, 5);
    // Subtle cyan inner rim around helmet window
    paint.rect("head", "front", 1, 1, 6, 1, "#82b8d4");
    paint.px("head", "front", 1, 2, "#9ed0ea");
  } else {
    // Cracked & blood-spattered visor inside opaque frosty fissures
    paint.rect("head", "front", 1, 2, 6, 5, "#ccd6e0");
    paint.px("head", "front", 2, 3, "#ffffff");
    paint.px("head", "front", 3, 4, "#ffffff");
    paint.px("head", "front", 4, 5, "#ffffff");
    paint.px("head", "front", 5, 2, "#ffffff");
    paint.px("head", "front", 2, 5, "#e6eef5");
    // Internal blood splatter
    paint.rect("head", "front", 2, 3, 2, 2, "#8f1318");
    paint.px("head", "front", 4, 4, "#b81d22");
    paint.px("head", "front", 3, 5, "#6b0a0e");
    paint.px("head", "front", 5, 3, "#a1171c");
  }

  // Torso pressure suit & chest control unit (DCM)
  paint.fill("torso", "all", suitWhite);
  paint.rect("torso", "front", 0, 0, 8, 2, suitShadow);
  paint.rect("torso", "front", 2, 2, 4, 4, "#4b5563");
  paint.rect("torso", "front", 2, 2, 4, 1, "#8c99a8");
  paint.px("torso", "front", 3, 4, "#4cd97b"); // status LED
  paint.px("torso", "front", 5, 4, "#f0a23b");
  paint.rect("torso", "front", 0, 8, 8, 2, jointDark);
  paint.rect("torso", "front", 3, 8, 2, 2, "#98a4b3");
  // PLSS backpack detail painted onto back
  paint.rect("torso", "back", 1, 1, 6, 9, packMetal);
  paint.rect("torso", "back", 2, 2, 4, 6, "#8c99a8");
  paint.rect("torso", "back", 2, 8, 4, 2, jointDark);

  // Arms
  for (const arm of ["armR", "armL"] as const) {
    paint.fill(arm, "all", suitWhite);
    rectSides(paint, arm, 0, 0, 4, 2, opts.stripeColor);
    paint.rect(arm, "front", 1, 3, 2, 2, opts.patchColor);
    rectSides(paint, arm, 0, 7, 4, 1, jointDark); // wrist lock ring
    rectSides(paint, arm, 0, 8, 4, 1, "#8d99a8"); // metal bearing ring
    rectSides(paint, arm, 0, 9, 4, 3, "#c4ced9"); // EVA glove
    paint.fill(arm, "bottom", "#98a4b2");
  }

  if (!opts.rightGloveOn) {
    // Expose thin inner liner glove painted on zhangBodyOrbit underneath
    paint.clear("armR", ["bottom"]);
    paint.erase("armR", "front", 0, 9, 4, 3);
    paint.erase("armR", "back", 0, 9, 4, 3);
    paint.erase("armR", "left", 0, 9, 4, 3);
    paint.erase("armR", "right", 0, 9, 4, 3);
  }

  // Legs & magnetic EVA boots
  for (const leg of ["legR", "legL"] as const) {
    paint.fill(leg, "all", suitWhite);
    rectSides(paint, leg, 0, 4, 4, 2, suitShadow);
    rectSides(paint, leg, 0, 9, 4, 3, jointDark);
    paint.rect(leg, "bottom", 0, 0, 4, 4, "#1b2028");
  }

  paint.grain("torso", "all", 0.04, 17);
  paint.grain("legR", "all", 0.04, 23);
  paint.grain("legL", "all", 0.04, 29);
}

export function createCharacterSkins(): CharacterSkins {
  const paintZhangBase = (paint: SkinPainter, orbitLiner: boolean) => {
    paintHairAndFace(paint, {
      skin: "#d19b72",
      skinShade: "#b67e58",
      hair: "#1b1e24",
      hairHighlight: "#2f343e",
      brow: "#17191f",
      pupil: "#14161a",
      mouth: "#9b644a",
      hasStubble: false,
    });
    paint.fill("torso", "all", "#262c35");
    paint.rect("torso", "front", 3, 0, 2, 2, "#d19b72");
    paint.fill("armR", "all", "#d19b72");
    paint.fill("armL", "all", "#d19b72");
    if (orbitLiner) {
      // Thin dark-cloth inner liner glove on right hand for orbital -100°C scene
      rectSides(paint, "armR", 0, 9, 4, 3, "#2a303a");
      paint.fill("armR", "bottom", "#21262e");
    }
    paint.fill("legR", "all", "#21262e");
    paint.fill("legL", "all", "#21262e");
  };

  // 1a. Zhang Earth Body (bare hands)
  const zhangBody = createSkin((paint) => paintZhangBase(paint, false));
  // 1b. Zhang Orbit Body (thin thermal cloth liner glove underneath EVA glove)
  const zhangBodyOrbit = createSkin((paint) => paintZhangBase(paint, true));

  // 2. Zhang Space Force Officer Tunic (Courtyard)
  const zhangOfficerClothes = createSkin(
    (paint) => {
      const coat = "#1c2738";
      const coatLight = "#26344a";
      const brass = "#d2ae5e";
      paint.fill("torso", "all", coat);
      paint.rect("torso", "front", 1, 1, 6, 9, coatLight);
      paint.rect("torso", "front", 3, 0, 2, 3, "#eef2f6"); // crisp shirt collar
      paint.rect("torso", "front", 3, 2, 1, 5, "#111722"); // tie
      paint.px("torso", "front", 4, 3, brass);
      paint.px("torso", "front", 4, 5, brass);
      paint.rect("torso", "front", 5, 2, 2, 1, brass);
      paint.rect("torso", "front", 0, 8, 8, 1, "#12161e"); // belt
      paint.rect("torso", "front", 3, 8, 2, 1, brass);

      for (const arm of ["armR", "armL"] as const) {
        paint.fill(arm, "all", coat);
        rectSides(paint, arm, 0, 0, 4, 1, brass); // shoulder piping
        paint.erase(arm, "front", 0, 9, 4, 3);
        paint.erase(arm, "back", 0, 9, 4, 3);
        paint.erase(arm, "left", 0, 9, 4, 3);
        paint.erase(arm, "right", 0, 9, 4, 3);
        paint.clear(arm, ["bottom"]);
      }
      for (const leg of ["legR", "legL"] as const) {
        paint.fill(leg, "all", "#161d29");
        rectSides(paint, leg, 0, 9, 4, 3, "#101318");
        paint.fill(leg, "bottom", "#0d0f14");
      }
      paint.grain("torso", "all", 0.04, 3);
    },
    { transparent: true },
  );

  // 3. Zhang Workshop / Basement Dark Tactical Work Jacket
  const zhangWorkClothes = createSkin(
    (paint) => {
      const jacket = "#2d343e";
      const pocket = "#212730";
      paint.fill("torso", "all", jacket);
      paint.rect("torso", "front", 1, 2, 2, 3, pocket);
      paint.rect("torso", "front", 5, 2, 2, 3, pocket);
      paint.rect("torso", "front", 3, 0, 2, 12, "#1c2128");
      paint.rect("torso", "front", 0, 8, 8, 2, "#171b22");
      paint.rect("torso", "front", 3, 8, 2, 1, "#8c939e");
      for (const arm of ["armR", "armL"] as const) {
        paint.fill(arm, "all", jacket);
        paint.erase(arm, "front", 0, 7, 4, 5);
        paint.erase(arm, "back", 0, 7, 4, 5);
        paint.erase(arm, "left", 0, 7, 4, 5);
        paint.erase(arm, "right", 0, 7, 4, 5);
        paint.clear(arm, ["bottom"]);
      }
      for (const leg of ["legR", "legL"] as const) {
        paint.fill(leg, "all", "#22272f");
        rectSides(paint, leg, 0, 9, 4, 3, "#14171c");
        paint.fill(leg, "bottom", "#101217");
      }
      paint.grain("torso", "all", 0.06, 11);
    },
    { transparent: true },
  );

  // 4. Zhang Orbital EVA Suits (Full & Right-Glove-Removed)
  const zhangEvaFull = createSkin(
    (paint) => {
      paintEvaSuitBase(paint, {
        visorMode: "gold",
        rightGloveOn: true,
        stripeColor: "#d9822b",
        patchColor: "#2f6aa8",
      });
    },
    { transparent: true },
  );

  const zhangEvaNoRightGlove = createSkin(
    (paint) => {
      paintEvaSuitBase(paint, {
        visorMode: "gold",
        rightGloveOn: false,
        stripeColor: "#d9822b",
        patchColor: "#2f6aa8",
      });
    },
    { transparent: true },
  );

  // 5. Elderly Collector (General Staff Mapping Bureau veteran, 50s)
  const collectorBody = createSkin((paint) => {
    paintHairAndFace(paint, {
      skin: "#d6a47d",
      skinShade: "#ba8762",
      hair: "#7a7d84",
      hairHighlight: "#9ea2aa",
      brow: "#5d6066",
      pupil: "#181a1f",
      mouth: "#a16e54",
      greyTemples: true,
    });
    paint.fill("torso", "all", "#d6cfbe");
    paint.fill("armR", "all", "#d6a47d");
    paint.fill("armL", "all", "#d6a47d");
    paint.fill("legR", "all", "#3a3632");
    paint.fill("legL", "all", "#3a3632");
  });

  const collectorClothes = createSkin(
    (paint) => {
      // Horn-rimmed spectacles painted onto head clothing front (transparent lenses!)
      paint.rect("head", "front", 0, 3, 4, 3, "#261d17");
      paint.rect("head", "front", 4, 3, 4, 3, "#261d17");
      paint.erase("head", "front", 1, 4, 2, 1);
      paint.erase("head", "front", 5, 4, 2, 1);

      paint.fill("torso", "all", "#5d4635");
      paint.rect("torso", "front", 3, 0, 2, 4, "#dfd8c8");
      paint.rect("torso", "front", 1, 4, 2, 3, "#493527");
      paint.rect("torso", "front", 5, 4, 2, 3, "#493527");
      paint.px("torso", "front", 4, 5, "#2b1e16");
      paint.px("torso", "front", 4, 7, "#2b1e16");
      for (const arm of ["armR", "armL"] as const) {
        paint.fill(arm, "all", "#5d4635");
        paint.erase(arm, "front", 0, 9, 4, 3);
        paint.erase(arm, "back", 0, 9, 4, 3);
        paint.erase(arm, "left", 0, 9, 4, 3);
        paint.erase(arm, "right", 0, 9, 4, 3);
        paint.clear(arm, ["bottom"]);
      }
      for (const leg of ["legR", "legL"] as const) {
        paint.fill(leg, "all", "#383430");
        rectSides(paint, leg, 0, 10, 4, 2, "#1c1816");
        paint.fill(leg, "bottom", "#151210");
      }
      paint.grain("torso", "all", 0.08, 41);
    },
    { transparent: true },
  );

  // 6. Delegate Bodies & Shared EVA Variants (Gold Visor -> Clear Visor -> Cracked Blood Visor)
  const delegateProfiles = [
    { skin: "#cfa07b", hair: "#888c94", brow: "#60646c", glasses: true },
    { skin: "#d8ac88", hair: "#3d3b3a", brow: "#2d2a28", glasses: false },
    { skin: "#c89670", hair: "#9ba0a8", brow: "#6c7078", glasses: true },
    { skin: "#d4a27d", hair: "#26282e", brow: "#1f2026", glasses: false },
    { skin: "#cca07e", hair: "#6b6967", brow: "#504e4c", glasses: false },
  ];

  const delegateBodies = delegateProfiles.map((p) =>
    createSkin((paint) => {
      paintHairAndFace(paint, {
        skin: p.skin,
        skinShade: "#ad7c5a",
        hair: p.hair,
        hairHighlight: "#aeb4be",
        brow: p.brow,
        pupil: "#16181e",
        mouth: "#99654d",
        greyTemples: true,
      });
      if (p.glasses) {
        paint.px("head", "front", 0, 4, "#242830");
        paint.px("head", "front", 3, 4, "#242830");
        paint.px("head", "front", 4, 4, "#242830");
        paint.px("head", "front", 7, 4, "#242830");
      }
      paint.fill("torso", "all", "#2c3645");
      paint.fill("armR", "all", p.skin);
      paint.fill("armL", "all", p.skin);
      paint.fill("legR", "all", "#262c36");
      paint.fill("legL", "all", "#262c36");
    }),
  );

  const delegateSuitGold = createSkin(
    (paint) => {
      paintEvaSuitBase(paint, {
        visorMode: "gold",
        rightGloveOn: true,
        stripeColor: "#2d6fa6",
        patchColor: "#c93b32",
      });
    },
    { transparent: true },
  );

  const delegateSuitClear = createSkin(
    (paint) => {
      paintEvaSuitBase(paint, {
        visorMode: "clear",
        rightGloveOn: true,
        stripeColor: "#2d6fa6",
        patchColor: "#c93b32",
      });
    },
    { transparent: true },
  );

  const delegateSuitCrackedBlood = createSkin(
    (paint) => {
      paintEvaSuitBase(paint, {
        visorMode: "cracked",
        rightGloveOn: true,
        stripeColor: "#2d6fa6",
        patchColor: "#c93b32",
      });
    },
    { transparent: true },
  );

  return {
    zhangBody,
    zhangBodyOrbit,
    zhangOfficerClothes,
    zhangWorkClothes,
    zhangEvaFull,
    zhangEvaNoRightGlove,
    collectorBody,
    collectorClothes,
    delegateBodies,
    delegateSuitGold,
    delegateSuitClear,
    delegateSuitCrackedBlood,
  };
}
