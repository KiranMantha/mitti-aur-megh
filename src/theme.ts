export const theme = {

  colour: {
    drought: {
      sky:       0xC9A96E,
      farHills:  0xA0785A,
      midGround: 0x8B6914,
      soil:      0x6D4C1F,
      trees:     0x5C4A1E,
    },
    restored: {
      sky:   0x64B5F6,
      soil:  0x3E2723,
      grass: 0x388E3C,
    },

    // UI surfaces
    surface:   0xFFF8E7,
    overlay:   0x1A1A1A,
    border:    0xC8A96E,

    // Semantic
    primary:   0x4CAF50,
    water:     0x4FC3F7,
    warning:   0xFF7043,
    muted:     0x8D6E63,

    // Shadows — never pure black
    shadow: {
      character: 0x2D4A1E,
      building:  0x1A237E,
      ui:        0x1B1B1B,
    },

    // HUD text (readable on drought sky)
    hudText:   0x3E2723,
    hudBg:     0xFFF8E7,

    // Season tints
    season: {
      summer:     0xE8C87A,
      monsoon:    0x4FC3F7,
      postmonsoon: 0xA5D6A7,
      winter:     0xB3C5D7,
    },
  },

  font: {
    display: 'GameFontDisplay',
    body:    'GameFont',
    mono:    'GameFontMono',
  },

  size: {
    xs:  10,
    sm:  12,
    md:  14,
    lg:  16,
    xl:  20,
    xxl: 28,

    gap:     8,
    padding: 12,
    radius:  8,

    buttonH:  44,
    buttonW:  120,
    avatarSm: 40,
    avatarMd: 80,
    slotSize: 56,
    barH:     10,
  },

  shadow: {
    character: { offset: { x: 4, y: 8 },  blur: 6, alpha: 0.28, color: 0x2D4A1E, quality: 3 },
    ui:        { offset: { x: 2, y: 4 },  blur: 4, alpha: 0.20, color: 0x1B1B1B, quality: 2 },
    building:  { offset: { x: 6, y: 10 }, blur: 8, alpha: 0.22, color: 0x1A237E, quality: 3 },
  },

  animation: {
    typewriterMs:  40,
    fadeMs:        200,
    toastMs:       2500,
    transitionMs:  400,
    lerpSpeed:     0.15,
  },

  zIndex: {
    terrain:    0,
    structures: 1,
    characters: 2,
    particles:  3,
    uiWorld:    4,
    uiHUD:      5,
    uiPanel:    6,
    uiDialog:   7,
    uiToast:    8,
  },

} as const;

export type Theme = typeof theme;
