import { Container, Graphics, Ticker } from 'pixi.js';
import { inputSystem } from '../core/InputSystem';
import { gameStore } from '../core/GameStore';

const SPEED       = 200;
const WORLD_MIN_X = -800;
const WORLD_MAX_X =  800;

// CoC-hero silhouette colours — bold, saturated, outlined
const COL_SKIN    = 0xF4A35C;
const COL_TUNIC   = 0xE8541A; // warm orange-red kurta
const COL_PANTS   = 0x3B2A1A;
const COL_HAIR    = 0x1A0A00;
const COL_OUTLINE = 0x110800;

export class Player {
  private readonly _container: Container;
  private readonly _figure: Container;

  /** World-space position (fed to camera) */
  worldX = 0;
  worldY = 0;

  /** Screen-space position (updated by GameScene camera) */
  screenX: number;
  screenY: number;

  private _bobT     = 0;
  private _facing   = 1; // 1 = right, -1 = left

  constructor(screenW: number, screenH: number) {
    this.screenX = screenW / 2;
    this.screenY = screenH * 0.72;

    this._container = new Container();
    this._container.x = this.screenX;
    this._container.y = this.screenY;

    this._figure = new Container();
    this._drawFigure();
    this._container.addChild(this._figure);
  }

  private _drawFigure(): void {
    const g = new Graphics();

    // ── proportions ──────────────────────────────────────────────────
    // Head is large (~1/3 total height) — CoC hero look
    const totalH  = 54;
    const headR   = 12;
    const neckH   = 4;
    const bodyW   = 20;
    const bodyH   = totalH * 0.38;
    const legH    = totalH * 0.32;
    const legW    = 8;
    const footW   = 11;
    const footH   = 5;

    const groundY  = 0;
    const legTopY  = groundY - legH;
    const bodyTopY = legTopY - bodyH;
    const neckTopY = bodyTopY - neckH;
    const headCY   = neckTopY - headR;

    // ── ground shadow ───────────────────────────────────────────────
    g.ellipse(0, groundY, 14, 5).fill({ color: 0x110800, alpha: 0.30 });

    // ── legs ────────────────────────────────────────────────────────
    // Left leg
    g.roundRect(-legW - 1, legTopY, legW, legH, 3)
      .fill({ color: COL_PANTS })
      .stroke({ color: COL_OUTLINE, width: 2 });
    // Right leg
    g.roundRect(1, legTopY, legW, legH, 3)
      .fill({ color: COL_PANTS })
      .stroke({ color: COL_OUTLINE, width: 2 });

    // ── feet / shoes ────────────────────────────────────────────────
    g.ellipse(-legW * 0.5 - 1, groundY - 2, footW * 0.5, footH * 0.5)
      .fill({ color: 0x2A1A08 })
      .stroke({ color: COL_OUTLINE, width: 1.5 });
    g.ellipse(legW * 0.5 + 1, groundY - 2, footW * 0.5, footH * 0.5)
      .fill({ color: 0x2A1A08 })
      .stroke({ color: COL_OUTLINE, width: 1.5 });

    // ── torso / kurta ───────────────────────────────────────────────
    g.roundRect(-bodyW / 2, bodyTopY, bodyW, bodyH + neckH, 4)
      .fill({ color: COL_TUNIC })
      .stroke({ color: COL_OUTLINE, width: 2.5 });

    // Collar V detail
    g.moveTo(-4, bodyTopY + 2).lineTo(0, bodyTopY + 7).lineTo(4, bodyTopY + 2)
      .stroke({ color: COL_OUTLINE, width: 1.5, alpha: 0.7 });

    // ── arms ────────────────────────────────────────────────────────
    const armW  = 7;
    const armH  = bodyH * 0.75;
    const armY  = bodyTopY + 4;
    g.roundRect(-bodyW / 2 - armW + 1, armY, armW, armH, 3)
      .fill({ color: COL_TUNIC })
      .stroke({ color: COL_OUTLINE, width: 2 });
    g.roundRect(bodyW / 2 - 1, armY, armW, armH, 3)
      .fill({ color: COL_TUNIC })
      .stroke({ color: COL_OUTLINE, width: 2 });

    // Hands (skin)
    g.circle(-bodyW / 2 - armW * 0.5 + 1, armY + armH, 4)
      .fill({ color: COL_SKIN })
      .stroke({ color: COL_OUTLINE, width: 1.5 });
    g.circle(bodyW / 2 + armW * 0.5 - 1, armY + armH, 4)
      .fill({ color: COL_SKIN })
      .stroke({ color: COL_OUTLINE, width: 1.5 });

    // ── head ────────────────────────────────────────────────────────
    g.circle(0, headCY, headR + 1)
      .fill({ color: COL_OUTLINE }); // thick outline by drawing slightly larger dark circle first
    g.circle(0, headCY, headR)
      .fill({ color: COL_SKIN });

    // Hair / top of head
    g.ellipse(0, headCY - headR * 0.55, headR * 0.85, headR * 0.52)
      .fill({ color: COL_HAIR });

    // Eyes — two dots
    g.circle(-headR * 0.32, headCY - 1, 2.0).fill({ color: 0x1A0A00 });
    g.circle( headR * 0.32, headCY - 1, 2.0).fill({ color: 0x1A0A00 });
    // Eye shine
    g.circle(-headR * 0.32 + 0.8, headCY - 2, 0.8).fill({ color: 0xFFFFFF });
    g.circle( headR * 0.32 + 0.8, headCY - 2, 0.8).fill({ color: 0xFFFFFF });

    this._figure.addChild(g);
  }

  get view(): Container { return this._container; }

  update(ticker: Ticker): void {
    inputSystem.update();
    const { moveX, moveY } = inputSystem.state;
    const dt = ticker.deltaTime / 60;

    if (moveX !== 0 || moveY !== 0) {
      const len = Math.hypot(moveX, moveY);
      const nx  = moveX / len;
      const ny  = moveY / len;

      const dx = nx * SPEED * dt;
      const dy = ny * SPEED * dt * 0.2;

      this.worldX = Math.max(WORLD_MIN_X, Math.min(WORLD_MAX_X, this.worldX + dx));
      this.worldY += dy;

      // Move screen position — GameScene camera will clamp/scroll from here
      this._container.x += dx;
      this.screenX = this._container.x;

      gameStore.set('playerX', this.worldX);
      gameStore.set('playerY', this.worldY);

      if (nx < 0 && this._facing > 0) {
        this._facing = -1;
        this._figure.scale.x = -1;
      } else if (nx > 0 && this._facing < 0) {
        this._facing = 1;
        this._figure.scale.x = 1;
      }

      // Walking bob
      this._bobT += ticker.deltaTime * 0.16;
      this._figure.y = Math.sin(this._bobT) * 2.2;
    } else {
      this._figure.y *= 0.82;
      this._bobT = 0;
    }
  }
}
