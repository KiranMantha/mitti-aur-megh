import { Application, Container, Graphics, Ticker, ColorMatrixFilter } from 'pixi.js';
import { theme } from '../theme';

interface ParallaxLayer {
  container: Container;
  factorX:   number;
}

export class WorldRenderer {
  private readonly _root: Container;
  private readonly _layers: ParallaxLayer[];
  private readonly _tintOverlay: Graphics;

  // Named layer containers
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

    // Create layer containers in back-to-front order
    this._sky        = new Container();
    this._clouds     = new Container();
    this._farMtns    = new Container();
    this._farTrees   = new Container();
    this._midGround  = new Container();
    this._terrain    = new Container();
    this._structures = new Container();
    this._characters = new Container();
    this._foreground = new Container();

    const ordered = [
      this._sky, this._clouds, this._farMtns, this._farTrees,
      this._midGround, this._terrain, this._structures,
      this._characters, this._foreground,
    ];
    ordered.forEach(l => this._root.addChild(l));

    this._layers = [
      { container: this._sky,        factorX: 0.00 },
      { container: this._clouds,     factorX: 0.02 },
      { container: this._farMtns,    factorX: 0.06 },
      { container: this._farTrees,   factorX: 0.12 },
      { container: this._midGround,  factorX: 0.35 },
      { container: this._terrain,    factorX: 1.00 },
      { container: this._structures, factorX: 1.00 },
      { container: this._characters, factorX: 1.00 },
      { container: this._foreground, factorX: 1.15 },
    ];

    // Drought desaturation on the entire world
    const droughtMatrix = new ColorMatrixFilter();
    droughtMatrix.saturate(-0.45, false);
    droughtMatrix.brightness(0.88, false);
    this._root.filters = [droughtMatrix];

    // Time-of-day tint overlay (full-screen, early morning)
    this._tintOverlay = new Graphics();
    this._tintOverlay.rect(0, 0, app.screen.width, app.screen.height)
      .fill({ color: 0xFFE8C0, alpha: 0.12 });

    this._drawWorld();
  }

  get view(): Container { return this._root; }

  get characterLayer(): Container { return this._characters; }

  private _drawWorld(): void {
    const sw = this.app.screen.width;
    const sh = this.app.screen.height;
    const W  = sw * 3;

    // ── Sky ─────────────────────────────────────────────────────────
    const sky = new Graphics();
    // Gradient effect: two overlapping rects
    sky.rect(-W, 0, W * 3, sh * 0.65)
      .fill({ color: theme.colour.drought.sky });
    // Horizon lighter band
    sky.rect(-W, sh * 0.45, W * 3, sh * 0.2)
      .fill({ color: 0xD4B483, alpha: 0.5 });
    this._sky.addChild(sky);

    // ── Clouds ──────────────────────────────────────────────────────
    const clouds = new Graphics();
    const cloudPositions = [
      { x: sw * 0.1, y: sh * 0.08, w: 180, h: 40 },
      { x: sw * 0.4, y: sh * 0.06, w: 220, h: 50 },
      { x: sw * 0.7, y: sh * 0.10, w: 160, h: 35 },
      { x: sw * 1.1, y: sh * 0.07, w: 200, h: 45 },
      { x: sw * 1.5, y: sh * 0.09, w: 140, h: 30 },
    ];
    for (const c of cloudPositions) {
      // Dusty, wispy drought clouds
      clouds.ellipse(c.x, c.y, c.w / 2, c.h / 2)
        .fill({ color: 0xE8D8B0, alpha: 0.4 });
      clouds.ellipse(c.x + c.w * 0.15, c.y - c.h * 0.2, c.w * 0.3, c.h * 0.4)
        .fill({ color: 0xE0CCA0, alpha: 0.3 });
    }
    this._clouds.addChild(clouds);

    // ── Far Mountains ────────────────────────────────────────────────
    const mtns = new Graphics();
    // Distant Deccan plateau silhouette
    mtns.moveTo(-W, sh * 0.62)
      .lineTo(-W * 0.5, sh * 0.28)
      .lineTo(-W * 0.1, sh * 0.32)
      .lineTo(sw * 0.2,  sh * 0.22)
      .lineTo(sw * 0.45, sh * 0.35)
      .lineTo(sw * 0.7,  sh * 0.25)
      .lineTo(sw * 0.95, sh * 0.30)
      .lineTo(sw * 1.3,  sh * 0.20)
      .lineTo(sw * 1.7,  sh * 0.28)
      .lineTo(sw * 2.0,  sh * 0.35)
      .lineTo(W * 2,     sh * 0.62)
      .closePath()
      .fill({ color: theme.colour.drought.farHills });
    // Atmospheric haze overlay on mountains
    mtns.rect(-W, sh * 0.45, W * 3, sh * 0.17)
      .fill({ color: theme.colour.drought.sky, alpha: 0.25 });
    this._farMtns.addChild(mtns);

    // ── Far Trees (skeletal drought trees) ──────────────────────────
    const farTrees = new Graphics();
    this._drawSkeletalTrees(farTrees, sw, sh, 18, sh * 0.55, 0.5, 0.6);
    this._farTrees.addChild(farTrees);

    // ── Mid-ground ──────────────────────────────────────────────────
    const mid = new Graphics();
    mid.moveTo(-W, sh)
      .lineTo(-W, sh * 0.58)
      .bezierCurveTo(sw * 0.1, sh * 0.52, sw * 0.3, sh * 0.56, sw * 0.5, sh * 0.54)
      .bezierCurveTo(sw * 0.7, sh * 0.52, sw * 0.9, sh * 0.57, sw * 1.2, sh * 0.55)
      .lineTo(W * 2, sh * 0.58)
      .lineTo(W * 2, sh)
      .closePath()
      .fill({ color: theme.colour.drought.midGround });
    this._midGround.addChild(mid);

    // More skeletal trees on mid-ground
    const midTrees = new Graphics();
    this._drawSkeletalTrees(midTrees, sw, sh, 12, sh * 0.60, 0.7, 0.85);
    this._midGround.addChild(midTrees);

    // ── Terrain (cracked Deccan earth) ──────────────────────────────
    const terrain = new Graphics();
    // Ground base
    terrain.rect(-W, sh * 0.68, W * 3, sh * 0.32)
      .fill({ color: theme.colour.drought.soil });

    // Crack marks (dried earth visual)
    const crackColor = 0x4A3018;
    for (let i = 0; i < 40; i++) {
      const cx = (Math.random() - 0.2) * sw * 2;
      const cy = sh * 0.72 + Math.random() * sh * 0.20;
      const len = 20 + Math.random() * 60;
      const angle = Math.random() * Math.PI;
      terrain.moveTo(cx, cy)
        .lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len)
        .stroke({ color: crackColor, width: 1.2, alpha: 0.5 });

      // Crack branches
      const branchAngle = angle + (Math.random() - 0.5) * 1.5;
      const branchLen   = len * 0.4;
      const midX = cx + Math.cos(angle) * len * 0.5;
      const midY = cy + Math.sin(angle) * len * 0.5;
      terrain.moveTo(midX, midY)
        .lineTo(midX + Math.cos(branchAngle) * branchLen, midY + Math.sin(branchAngle) * branchLen)
        .stroke({ color: crackColor, width: 0.8, alpha: 0.35 });
    }

    // Dusty patches (lighter areas)
    for (let i = 0; i < 8; i++) {
      const px = (Math.random() - 0.1) * sw * 2;
      const py = sh * 0.74 + Math.random() * sh * 0.15;
      terrain.ellipse(px, py, 40 + Math.random() * 60, 12 + Math.random() * 18)
        .fill({ color: 0xB09060, alpha: 0.18 });
    }
    this._terrain.addChild(terrain);

    // Rocks on terrain
    const rocks = new Graphics();
    const rockPositions = [
      { x: sw * 0.15, y: sh * 0.73, w: 28, h: 14 },
      { x: sw * 0.38, y: sh * 0.76, w: 20, h: 10 },
      { x: sw * 0.62, y: sh * 0.74, w: 35, h: 16 },
      { x: sw * 0.82, y: sh * 0.77, w: 22, h: 11 },
    ];
    for (const r of rockPositions) {
      rocks.ellipse(r.x, r.y, r.w, r.h).fill({ color: 0x9E8060, alpha: 0.8 });
      rocks.ellipse(r.x - 3, r.y - 2, r.w * 0.6, r.h * 0.5).fill({ color: 0xB09870, alpha: 0.5 });
    }
    this._terrain.addChild(rocks);

    // ── Foreground (close terrain edge + more cracks) ────────────────
    const fg = new Graphics();
    fg.rect(-W, sh * 0.88, W * 3, sh * 0.12)
      .fill({ color: 0x5A3A10 });
    // Foreground cracks
    for (let i = 0; i < 12; i++) {
      const cx = (Math.random() - 0.1) * sw;
      fg.moveTo(cx, sh * 0.89)
        .lineTo(cx + (Math.random() - 0.5) * 40, sh * 0.91)
        .stroke({ color: 0x3A2008, width: 2, alpha: 0.6 });
    }
    this._foreground.addChild(fg);

    // ── Atmospheric haze overlay on far layers ────────────────────────
    const haze = new Graphics();
    haze.rect(-W, sh * 0.20, W * 3, sh * 0.35)
      .fill({ color: theme.colour.drought.sky, alpha: 0.08 });
    this._farMtns.addChild(haze);

    // Time-of-day overlay (after everything)
    this._root.addChild(this._tintOverlay);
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
    for (let i = 0; i < count; i++) {
      const tx    = (i / count + Math.random() * 0.05) * sw * 1.8 - sw * 0.1;
      const scale = minScale + Math.random() * (maxScale - minScale);
      const th    = 40 * scale;
      const tw    = 6 * scale;

      // Trunk
      gfx.rect(tx - tw / 2, baseY - th, tw, th)
        .fill({ color, alpha: 0.7 });

      // Branches — skeletal, drought look
      const branches = [
        { dx: -tw * 2.5, dy: -th * 0.65, len: tw * 4,   angle: -0.7 },
        { dx:  tw * 2.5, dy: -th * 0.60, len: tw * 3.5, angle:  0.7 },
        { dx: -tw * 1.5, dy: -th * 0.80, len: tw * 2.5, angle: -0.5 },
        { dx:  tw * 1.5, dy: -th * 0.75, len: tw * 2,   angle:  0.5 },
        { dx:  0,        dy: -th * 0.95, len: tw * 1.5, angle:  0.1 },
      ];

      for (const b of branches) {
        gfx.moveTo(tx + b.dx * 0.1, baseY - th + (th - Math.abs(b.dy * th)))
          .lineTo(
            tx + b.dx * 0.1 + Math.cos(b.angle) * b.len,
            baseY - th + (th - Math.abs(b.dy * th)) - Math.abs(Math.sin(b.angle)) * b.len * 0.5,
          )
          .stroke({ color, width: tw * 0.3, alpha: 0.6 });
      }
    }
  }

  update(_ticker: Ticker, cameraX: number, cameraY: number): void {
    for (const { container, factorX } of this._layers) {
      container.x = -cameraX * factorX;
      container.y = -cameraY * 0.05;
    }
  }
}
