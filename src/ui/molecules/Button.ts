import { Graphics, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { Label } from '../atoms/Label';
import { theme } from '../../theme';

export interface ButtonProps extends ComponentProps {
  label:     string;
  width?:    number;
  height?:   number;
  color?:    number;
  disabled?: boolean;
}

export interface ButtonEvents extends Record<string, unknown> {
  tap: void;
}

// CoC-style button layers (back to front):
//   1. Dark shadow rect (offset down-right)
//   2. Dark outline rect (1px inset from edge)
//   3. Main fill rect
//   4. Gold bevel top-left highlight
//   5. Label

export class Button extends Component<ButtonProps, ButtonEvents> {
  private _pressScale = 1;
  private _pressing   = false;

  protected build(): void {
    const w    = this.props.width  ?? theme.size.buttonW;
    const h    = this.props.height ?? theme.size.buttonH;
    const base = this.props.disabled ? 0x6B5030 : (this.props.color ?? 0x4E2D0A);

    const bg = new Graphics();

    // Drop shadow (dark, offset)
    bg.roundRect(3, 4, w, h, 6).fill({ color: 0x0A0500, alpha: 0.55 });

    // Outer dark stroke ring
    bg.roundRect(0, 0, w, h, 6).fill({ color: 0x1A0800 });

    // Main fill (wood brown)
    bg.roundRect(2, 2, w - 4, h - 4, 5).fill({ color: base });

    // Gold bevel — top edge highlight
    bg.roundRect(3, 3, w - 6, 3, 2).fill({ color: 0xE8C060, alpha: 0.75 });

    // Gold bevel — left edge highlight
    bg.roundRect(3, 3, 3, h - 7, 2).fill({ color: 0xD4A840, alpha: 0.55 });

    // Bottom-right inner shadow
    bg.roundRect(3, h - 6, w - 6, 3, 2).fill({ color: 0x0A0500, alpha: 0.40 });

    this.addChild(bg);

    const label = new Label({
      text:  this.props.label,
      size:  'md',
      color: this.props.disabled ? 0xAA9070 : 0xFFEED0,
      align: 'center',
      x:     w / 2,
      y:     h / 2 - 7,
    });
    this.addChild(label);

    if (!this.props.disabled) {
      this.eventMode = 'static';
      this.cursor    = 'pointer';
      this.on('pointerdown',    () => { this._pressing = true; });
      this.on('pointerup',      () => {
        if (this._pressing) {
          this._pressing = false;
          this.emitEvent('tap', undefined as void);
        }
      });
      this.on('pointerupoutside', () => { this._pressing = false; });
    }
  }

  override update(_ticker: Ticker): void {
    const target = this._pressing ? 0.94 : 1.0;
    this._pressScale += (target - this._pressScale) * 0.28;
    this.scale.set(this._pressScale);
  }
}
