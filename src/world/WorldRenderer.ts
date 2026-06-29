import { Application, Container, Graphics, Ticker, ColorMatrixFilter } from 'pixi.js';
import { theme } from '../theme';

interface ParallaxLayer {
  container: Container;
  factorX:   number;
}

export class WorldRenderer {
  private readonly _root: Container;
  private readonly _layers: ParallaxLayer[];

  private readonly _sky:        Container;
  private readonly _clouds:     Container;
  private readonly _farMtns:    Container;
  private readonly _farTrees:   Container;
  private readonly _midGround:  Container;
  private readonly _terrain:    Container;
  private readonly _structures: Container;
  private readonly _characters: Container;
  private readonly _foreground: Container;

  constructor(private readonly app: Application) {
    this._root = new Container();

    this._sky        = new Container();
    this._clouds     = new Container();
    this._farMtns    = new Container();
    this._farTrees   = new Container();
    this._midGround  = new Container();
    this._terrain    = new Container();
    this._structures = new Container();
    this._characters = new Container();
    this._foreground = new Container();

    [
      this._sky, this._clouds, this._farMtns, this._farTrees,
      this._midGround, this._terrain, this._structures,
      this._characters, this._foreground,
    ].forEach(l => this._root.addChild(l));

    this._layers = [
      { container: this._sky,        factorX: 0.00 },
      { container: this._clouds,     factorX: 0.03 },
      { container: this._farMtns,    factorX: 0.08 },
      { container: this._farTrees,   factorX: 0.14 },
      { container: this._midGround,  factorX: 0.30 },
      { container: this._terrain,    factorX: 1.00 },
      { container: this._structures, factorX: 1.00 },
      { container: this._characters, factorX: 1.00 },
      { container: this._foreground, factorX: 1.20 },
    ];

    // Slight desaturation to give parched feel without washing out depth
    const drought = new ColorMatrixFilter();
    drought.saturate(-0.25, false);
    drought.brightness(0.92, false);
    this._root.filters = [drought];

    this._drawWorld();
  }

  get view(): Container { return this._root; }
  get characterLayer(): Container { return this._characters; }

  private _drawWorld(): void {
    const sw = this.app.screen.width;
    const sh = this.app.screen.height;
    const W  = sw * 3; // wide enough for parallax scroll

    // ── SKY — drought dusk palette, warm amber dominant ──
    const sky = new Graphics();
    // Full background fill — deep amber
    sky.rect(-W, 0, W * 3, sh)
      .fill({ color: 0xC47830 });
    // Top wash: slightly cooler sienna
    sky.rect(-W, 0, W * 3, sh * 0.35)
      .fill({ color: 0xA86828, alpha: 0.55 });
    // Upper quarter: very subtle dust-blue tint only at the very top
    sky.rect(-W, 0, W * 3, sh * 0.14)
      .fill({ color: 0x705848, alpha: 0.45 });
    // Horizon glow: brightest amber strip just above mountains
    sky.rect(-W, sh * 0.50, W * 3, sh * 0.16)
      .fill({ color: 0xE8A040, alpha: 0.55 });
    this._sky.addChild(sky);

    // ── CLOUDS — wispy drought streaks, not solid blobs ──
    const clouds = new Graphics();
    const wispData = [
      { x: sw * -0.05, y: sh * 0.05, w: 260, h: 8,  alpha: 0.18 },
      { x: sw *  0.15, y: sh * 0.09, w: 180, h: 6,  alpha: 0.14 },
      { x: sw *  0.38, y: sh * 0.04, w: 320, h: 10, alpha: 0.20 },
      { x: sw *  0.55, y: sh * 0.12, w: 140, h: 5,  alpha: 0.12 },
      { x: sw *  0.72, y: sh * 0.07, w: 240, h: 9,  alpha: 0.16 },
      { x: sw *  0.90, y: sh * 0.03, w: 200, h: 7,  alpha: 0.15 },
      { x: sw *  1.10, y: sh * 0.10, w: 160, h: 6,  alpha: 0.13 },
      { x: sw *  1.30, y: sh * 0.06, w: 280, h: 8,  alpha: 0.17 },
      { x: sw *  1.55, y: sh * 0.14, w: 120, h: 4,  alpha: 0.11 },
    ];
    for (const c of wispData) {
      // Main wisp streak
      clouds.ellipse(c.x + c.w * 0.5, c.y, c.w * 0.5, c.h)
        .fill({ color: 0xF0DDB0, alpha: c.alpha });
      // Feathery taper on right
      clouds.ellipse(c.x + c.w * 0.82, c.y - c.h * 0.3, c.w * 0.22, c.h * 0.55)
        .fill({ color: 0xF0DDB0, alpha: c.alpha * 0.5 });
    }
    this._clouds.addChild(clouds);

    // ── FAR MOUNTAINS — layered plateau silhouette with ridge highlights ──
    const mtns = new Graphics();

    // Rear range: very distant, blue-purple atmospheric (shifted lower)
    mtns.moveTo(-W, sh * 0.72)
      .lineTo(-W * 0.4, sh * 0.42)
      .lineTo(sw * 0.0,  sh * 0.36)
      .lineTo(sw * 0.18, sh * 0.40)
      .lineTo(sw * 0.35, sh * 0.30)
      .lineTo(sw * 0.52, sh * 0.38)
      .lineTo(sw * 0.68, sh * 0.28)
      .lineTo(sw * 0.85, sh * 0.35)
      .lineTo(sw * 1.05, sh * 0.26)
      .lineTo(sw * 1.25, sh * 0.33)
      .lineTo(sw * 1.50, sh * 0.30)
      .lineTo(sw * 1.75, sh * 0.38)
      .lineTo(sw * 2.10, sh * 0.44)
      .lineTo(W * 2,     sh * 0.72)
      .closePath()
      .fill({ color: 0x6A5868 }); // blue-purple distant mountains

    // Mid range: brownish plateau (shifted lower)
    mtns.moveTo(-W, sh * 0.72)
      .lineTo(-W * 0.2, sh * 0.48)
      .lineTo(sw * 0.05, sh * 0.52)
      .lineTo(sw * 0.22, sh * 0.45)
      .lineTo(sw * 0.40, sh * 0.50)
      .lineTo(sw * 0.58, sh * 0.42)
      .lineTo(sw * 0.75, sh * 0.48)
      .lineTo(sw * 0.92, sh * 0.44)
      .lineTo(sw * 1.15, sh * 0.52)
      .lineTo(sw * 1.40, sh * 0.46)
      .lineTo(sw * 1.65, sh * 0.50)
      .lineTo(W * 2,     sh * 0.72)
      .closePath()
      .fill({ color: theme.colour.drought.farHills }); // 0xA0785A

    // Ridge highlight lines on the mid-range peaks
    const ridgePoints = [
      [sw * 0.22, sh * 0.45, sw * 0.35, sh * 0.48],
      [sw * 0.58, sh * 0.42, sw * 0.68, sh * 0.45],
      [sw * 0.92, sh * 0.44, sw * 1.05, sh * 0.47],
    ] as const;
    for (const [x1, y1, x2, y2] of ridgePoints) {
      mtns.moveTo(x1, y1).lineTo(x2, y2)
        .stroke({ color: 0xD4A870, width: 1.5, alpha: 0.6 });
    }

    // Atmospheric haze blending distant peaks into sky
    mtns.rect(-W, sh * 0.28, W * 3, sh * 0.20)
      .fill({ color: 0x9B7040, alpha: 0.22 });

    this._farMtns.addChild(mtns);

    // ── FAR TREES — tight small skeletal row ──
    const farTrees = new Graphics();
    this._drawSkeletalTrees(farTrees, sw, sh, 22, sh * 0.660, 0.30, 0.46);
    this._farTrees.addChild(farTrees);

    // ── MID-GROUND — CoC-style: bright fill + bold top edge outline ──
    const mid = new Graphics();
    const midTopY = sh * 0.660;
    // Fill
    mid.moveTo(-W, sh)
      .lineTo(-W, midTopY)
      .bezierCurveTo(-W * 0.3, midTopY - sh*0.02, sw * 0.0,  midTopY + sh*0.01, sw * 0.25, midTopY - sh*0.005)
      .bezierCurveTo(sw * 0.5,  midTopY - sh*0.01, sw * 0.70, midTopY + sh*0.008, sw * 0.90, midTopY - sh*0.006)
      .bezierCurveTo(sw * 1.10, midTopY - sh*0.012, sw * 1.35, midTopY + sh*0.005, sw * 1.6, midTopY - sh*0.004)
      .lineTo(W * 2, midTopY)
      .lineTo(W * 2, sh)
      .closePath()
      .fill({ color: 0xA07828 }); // brighter ochre
    // Bold outline on top edge (CoC terrain layer look)
    mid.moveTo(-W, midTopY)
      .bezierCurveTo(-W * 0.3, midTopY - sh*0.02, sw * 0.0, midTopY + sh*0.01, sw * 0.25, midTopY - sh*0.005)
      .bezierCurveTo(sw * 0.5, midTopY - sh*0.01, sw * 0.70, midTopY + sh*0.008, sw * 0.90, midTopY - sh*0.006)
      .bezierCurveTo(sw * 1.10, midTopY - sh*0.012, sw * 1.35, midTopY + sh*0.005, sw * 1.6, midTopY - sh*0.004)
      .lineTo(W * 2, midTopY)
      .stroke({ color: 0x1A0A00, width: 3.5, alpha: 0.9 });
    // Inner highlight strip
    mid.rect(-W, midTopY + 4, W * 3, sh * 0.012)
      .fill({ color: 0xC09040, alpha: 0.55 });

    this._midGround.addChild(mid);

    const midTrees = new Graphics();
    this._drawSkeletalTrees(midTrees, sw, sh, 10, sh * 0.680, 0.55, 0.78);
    this._midGround.addChild(midTrees);

    // ── TERRAIN — bold layered Deccan earth (CoC contrast) ──
    const terrain = new Graphics();
    const groundTop = sh * 0.72;
    const rng = seededRng(42);

    // Walking surface — warmest, most saturated
    terrain.rect(-W, groundTop - sh * 0.005, W * 3, sh * 0.08)
      .fill({ color: 0xC8862A }); // bright dry amber
    // Bold top edge — "layer edge" like CoC ground tiles
    terrain.rect(-W, groundTop - sh * 0.005, W * 3, 4)
      .fill({ color: 0x1A0800 });
    // Highlight under edge
    terrain.rect(-W, groundTop + 4, W * 3, sh * 0.008)
      .fill({ color: 0xE0A848, alpha: 0.6 });

    // Sub-surface band — darker
    terrain.rect(-W, groundTop + sh * 0.075, W * 3, sh * 0.07)
      .fill({ color: 0x8B5218 });
    terrain.rect(-W, groundTop + sh * 0.075, W * 3, 3)
      .fill({ color: 0x1A0800, alpha: 0.7 });

    // Deep soil
    terrain.rect(-W, groundTop + sh * 0.145, W * 3, sh * 0.15)
      .fill({ color: 0x4E2E08 });

    // Crack network on the surface
    for (let i = 0; i < 60; i++) {
      const cx    = (rng() - 0.1) * sw * 2.4;
      const cy    = groundTop + rng() * sh * 0.065;
      const len   = 14 + rng() * 48;
      const angle = rng() * Math.PI;
      terrain.moveTo(cx, cy)
        .lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len)
        .stroke({ color: 0x2A1000, width: 1.8, alpha: 0.70 });
      if (rng() > 0.35) {
        const ba = angle + (rng() - 0.5) * 1.5;
        const bl = len * (0.2 + rng() * 0.25);
        const mx = cx + Math.cos(angle) * len * 0.5;
        const my = cy + Math.sin(angle) * len * 0.5;
        terrain.moveTo(mx, my)
          .lineTo(mx + Math.cos(ba) * bl, my + Math.sin(ba) * bl)
          .stroke({ color: 0x2A1000, width: 1.1, alpha: 0.45 });
      }
    }

    // Light dusty patches
    for (let i = 0; i < 10; i++) {
      terrain.ellipse(
        (rng() - 0.05) * sw * 2.2,
        groundTop + rng() * sh * 0.055,
        40 + rng() * 55, 8 + rng() * 12,
      ).fill({ color: 0xE0B060, alpha: 0.16 });
    }

    this._terrain.addChild(terrain);

    // Rocks — bigger, bolder, outlined
    const rocks = new Graphics();
    const rockData = [
      { x: sw * -0.05, y: sh * 0.748, rx: 20, ry: 11 },
      { x: sw *  0.14, y: sh * 0.758, rx: 15, ry: 8  },
      { x: sw *  0.32, y: sh * 0.745, rx: 24, ry: 12 },
      { x: sw *  0.55, y: sh * 0.760, rx: 13, ry: 7  },
      { x: sw *  0.70, y: sh * 0.747, rx: 30, ry: 14 },
      { x: sw *  0.89, y: sh * 0.755, rx: 18, ry: 9  },
      { x: sw *  1.08, y: sh * 0.749, rx: 22, ry: 11 },
    ];
    for (const r of rockData) {
      rocks.ellipse(r.x, r.y, r.rx, r.ry)
        .fill({ color: 0x8C6E3A })
        .stroke({ color: 0x1A0A00, width: 2, alpha: 0.8 });
      rocks.ellipse(r.x - 3, r.y - 3, r.rx * 0.5, r.ry * 0.45)
        .fill({ color: 0xB08E56, alpha: 0.6 });
    }
    this._terrain.addChild(rocks);

    // ── FOREGROUND — darkest closest strip with bold top edge ──
    const fg = new Graphics();
    const fgTopY = sh * 0.905;
    fg.rect(-W, fgTopY, W * 3, sh * 0.10).fill({ color: 0x3A2008 });
    fg.rect(-W, fgTopY, W * 3, 4).fill({ color: 0x1A0800 });
    fg.rect(-W, fgTopY + 4, W * 3, sh * 0.010).fill({ color: 0x6A4018, alpha: 0.5 });

    for (let i = 0; i < 10; i++) {
      const cx = (rng() - 0.05) * sw * 1.8;
      fg.moveTo(cx, fgTopY + 6)
        .lineTo(cx + (rng() - 0.5) * 50, fgTopY + 22)
        .stroke({ color: 0x180A02, width: 2.5, alpha: 0.65 });
    }
    this._foreground.addChild(fg);

    // Tint overlay last — early morning dust haze
    const tint = new Graphics();
    tint.rect(-W, 0, W * 3, sh)
      .fill({ color: 0xC88040, alpha: 0.06 });
    this._root.addChild(tint);
  }

  private _drawSkeletalTrees(
    gfx: Graphics,
    sw: number,
    _sh: number,
    count: number,
    baseY: number,
    minScale: number,
    maxScale: number,
  ): void {
    const color = theme.colour.drought.trees;
    const rng   = seededRng(99 + count);

    for (let i = 0; i < count; i++) {
      const tx    = (i / count + rng() * 0.04) * sw * 1.9 - sw * 0.08;
      const sc    = minScale + rng() * (maxScale - minScale);
      const th    = 38 * sc;
      const tw    = 5  * sc;

      // Trunk
      gfx.rect(tx - tw / 2, baseY - th, tw, th)
        .fill({ color, alpha: 0.75 });

      // Branches
      const branchDefs = [
        { frac: 0.55, angle: -0.75, len: tw * 5.0 },
        { frac: 0.50, angle:  0.72, len: tw * 4.5 },
        { frac: 0.72, angle: -0.50, len: tw * 3.2 },
        { frac: 0.68, angle:  0.48, len: tw * 2.8 },
        { frac: 0.85, angle: -0.20, len: tw * 2.0 },
        { frac: 0.82, angle:  0.22, len: tw * 1.8 },
      ];
      for (const b of branchDefs) {
        const bx = tx;
        const by = baseY - th * b.frac;
        gfx.moveTo(bx, by)
          .lineTo(bx + Math.cos(b.angle) * b.len, by - Math.abs(Math.sin(b.angle)) * b.len * 0.55)
          .stroke({ color, width: Math.max(tw * 0.28, 0.7), alpha: 0.65 });
      }
    }
  }

  update(_ticker: Ticker, cameraX: number, cameraY: number): void {
    for (const { container, factorX } of this._layers) {
      container.x = -cameraX * factorX;
      container.y = -cameraY * 0.04;
    }
  }
}

// Simple deterministic RNG (mulberry32) — avoids random jitter on each hot-reload
function seededRng(seed: number): () => number {
  let s = seed;
  return (): number => {
    s |= 0;
    s  = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
