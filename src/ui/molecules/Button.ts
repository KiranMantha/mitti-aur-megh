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

export class Button extends Component<ButtonProps, ButtonEvents> {
  private _bg!:    Graphics;
  private _label!: Label;
  private _pressScale = 1;
  private _pressing   = false;

  protected build(): void {
    const w = this.props.width  ?? theme.size.buttonW;
    const h = this.props.height ?? theme.size.buttonH;
    const color = this.props.disabled
      ? theme.colour.muted
      : (this.props.color ?? theme.colour.primary);

    this._bg = new Graphics();
    this._bg.roundRect(0, 0, w, h, theme.size.radius)
      .fill({ color, alpha: 0.9 });
    this.addChild(this._bg);

    this._label = new Label({
      text:  this.props.label,
      size:  'md',
      color: 0xFFFFFF,
      align: 'center',
      x:     w / 2,
      y:     h / 2 - 7,
    });
    this.addChild(this._label);

    if (!this.props.disabled) {
      this.eventMode = 'static';
      this.cursor    = 'pointer';
      this.on('pointerdown', () => { this._pressing = true; });
      this.on('pointerup',   () => {
        if (this._pressing) {
          this._pressing = false;
          this.emitEvent('tap', undefined as void);
        }
      });
      this.on('pointerupoutside', () => { this._pressing = false; });
    }
  }

  override update(_ticker: Ticker): void {
    const targetScale = this._pressing ? 0.93 : 1;
    this._pressScale += (targetScale - this._pressScale) * 0.3;
    this.scale.set(this._pressScale);
  }
}
