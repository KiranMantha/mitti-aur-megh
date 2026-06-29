import { Application, Graphics, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { inputSystem } from '../../core/InputSystem';

export interface JoystickProps extends ComponentProps {
  app: Application;
}

export interface JoystickEvents extends Record<string, unknown> {
  move:    { x: number; y: number };
  release: void;
}

export class Joystick extends Component<JoystickProps, JoystickEvents> {
  private readonly _app: Application;
  private _gfx!:         Graphics;
  private _baseX!:       number;
  private _baseY!:       number;
  private readonly _radius     = 60;
  private readonly _knobRadius = 28;
  private _knobX     = 0;
  private _knobY     = 0;
  private _touching  = false;
  private _touchId:  number | null = null;
  private _tick!:    (t: Ticker) => void;
  private readonly _onTouchStart: (e: TouchEvent) => void;
  private readonly _onTouchMove:  (e: TouchEvent) => void;
  private readonly _onTouchEnd:   (e: TouchEvent) => void;

  constructor(props: JoystickProps) {
    super(props);
    this._app = props.app;
    this._onTouchStart = this._handleTouchStart.bind(this);
    this._onTouchMove  = this._handleTouchMove.bind(this);
    this._onTouchEnd   = this._handleTouchEnd.bind(this);
  }

  protected build(): void {
    this._baseX = 120;
    this._baseY = this._app.screen.height - 120;

    this._gfx = new Graphics();
    this.addChild(this._gfx);

    const canvas = this._app.canvas;
    canvas.addEventListener('touchstart', this._onTouchStart, { passive: true });
    canvas.addEventListener('touchmove',  this._onTouchMove,  { passive: true });
    canvas.addEventListener('touchend',   this._onTouchEnd,   { passive: true });

    this._tick = (_t: Ticker) => this._draw();
    this._app.ticker.add(this._tick);
  }

  protected override teardown(): void {
    this._app.ticker.remove(this._tick);
    const canvas = this._app.canvas;
    canvas.removeEventListener('touchstart', this._onTouchStart);
    canvas.removeEventListener('touchmove',  this._onTouchMove);
    canvas.removeEventListener('touchend',   this._onTouchEnd);
  }

  private _handleTouchStart(e: TouchEvent): void {
    for (const t of Array.from(e.changedTouches)) {
      if (t.clientX < this._app.screen.width / 2 && this._touchId === null) {
        this._touchId = t.identifier;
        this._touching = true;
        this._updateKnob(t.clientX, t.clientY);
      }
    }
  }

  private _handleTouchMove(e: TouchEvent): void {
    for (const t of Array.from(e.changedTouches)) {
      if (t.identifier === this._touchId) {
        this._updateKnob(t.clientX, t.clientY);
      }
    }
  }

  private _handleTouchEnd(e: TouchEvent): void {
    for (const t of Array.from(e.changedTouches)) {
      if (t.identifier === this._touchId) {
        this._touchId  = null;
        this._touching = false;
        this._knobX    = 0;
        this._knobY    = 0;
        inputSystem.setJoystickInput(0, 0);
        this.emitEvent('release', undefined as void);
      }
    }
  }

  private _updateKnob(clientX: number, clientY: number): void {
    const rect   = this._app.canvas.getBoundingClientRect();
    const scaleX = this._app.screen.width  / rect.width;
    const scaleY = this._app.screen.height / rect.height;
    const dx     = (clientX - rect.left) * scaleX - this._baseX;
    const dy     = (clientY - rect.top)  * scaleY - this._baseY;
    const dist   = Math.min(Math.hypot(dx, dy), this._radius);
    const angle  = Math.atan2(dy, dx);

    this._knobX = Math.cos(angle) * dist;
    this._knobY = Math.sin(angle) * dist;

    const nx = this._knobX / this._radius;
    const ny = this._knobY / this._radius;
    inputSystem.setJoystickInput(nx, ny);
    this.emitEvent('move', { x: nx, y: ny });
  }

  private _draw(): void {
    this._gfx.clear();
    if (!this._touching) return;

    // Base ring
    this._gfx.circle(this._baseX, this._baseY, this._radius)
      .fill({ color: 0x000000, alpha: 0.15 })
      .stroke({ color: 0xFFFFFF, alpha: 0.25, width: 2 });

    // Knob
    this._gfx.circle(
      this._baseX + this._knobX,
      this._baseY + this._knobY,
      this._knobRadius,
    ).fill({ color: 0xFFFFFF, alpha: 0.45 });
  }
}
