import { Container, Graphics, Ticker } from 'pixi.js';
import { DropShadowFilter } from 'pixi-filters';
import { inputSystem } from '../core/InputSystem';
import { gameStore } from '../core/GameStore';
import { theme } from '../theme';

const SPEED       = 180;
const WORLD_MIN_X = -600;
const WORLD_MAX_X =  600;

export class Player {
  private readonly _container: Container;
  private readonly _shadow:    Graphics;
  private readonly _body:      Graphics;

  worldX = 0;
  worldY = 0;

  constructor(screenW: number, screenH: number) {
    this._container = new Container();

    // Ellipse shadow beneath feet (not DropShadowFilter — per spec)
    this._shadow = new Graphics();
    this._shadow.ellipse(0, 0, 14, 6)
      .fill({ color: theme.colour.shadow.character, alpha: 0.32 });
    this._container.addChild(this._shadow);

    // Player body — placeholder rectangle
    const w = 28;
    const h = 44;
    this._body = new Graphics();
    // Shirt
    this._body.rect(-w / 2, -h, w, h * 0.55)
      .fill({ color: 0x7B5EA7 }); // kurta purple
    // Pants
    this._body.rect(-w / 2, -h * 0.45, w, h * 0.45)
      .fill({ color: 0x4E342E }); // dark brown
    // Head
    this._body.ellipse(0, -h - 10, 12, 12)
      .fill({ color: 0xA87848 }); // skin tone
    this._container.addChild(this._body);

    // DropShadowFilter on the CONTAINER (not individual graphics) — Ghibli spec
    this._container.filters = [
      new DropShadowFilter({
        ...theme.shadow.character,
      }),
    ];

    // Starting position (center-bottom of viewport)
    this._container.x = screenW / 2;
    this._container.y = screenH * 0.75;
    this._shadow.y    = 2;
  }

  get view(): Container { return this._container; }

  update(ticker: Ticker): void {
    inputSystem.update();
    const { moveX, moveY } = inputSystem.state;

    const dt = ticker.deltaTime / 60;

    if (moveX !== 0 || moveY !== 0) {
      // Normalize diagonal movement
      const len = Math.hypot(moveX, moveY);
      const nx  = moveX / len;
      const ny  = moveY / len;

      this.worldX = Math.max(WORLD_MIN_X, Math.min(WORLD_MAX_X, this.worldX + nx * SPEED * dt));
      this.worldY += ny * SPEED * dt * 0.3;

      gameStore.set('playerX', this.worldX);
      gameStore.set('playerY', this.worldY);

      // Flip sprite on horizontal movement
      this._body.scale.x = nx < 0 ? -1 : 1;
    }

    // Subtle bob animation when moving
    if (Math.abs(moveX) > 0.1 || Math.abs(moveY) > 0.1) {
      this._container.y += Math.sin(performance.now() * 0.008) * 0.4;
    }

    // Shadow squash/stretch with movement
    this._shadow.scale.x = 1 - Math.abs(moveY) * 0.1;
  }
}
