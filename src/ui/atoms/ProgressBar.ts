import { Graphics, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { theme } from '../../theme';

export interface ProgressBarProps extends ComponentProps {
  width:        number;
  height?:      number;
  value:        number;
  trackColor?:  number;
  fillColor?:   number;
  rounded?:     boolean;
}

export class ProgressBar extends Component<ProgressBarProps> {
  private _track!: Graphics;
  private _fill!:  Graphics;
  private _targetValue: number;
  private _currentValue: number;

  constructor(props: ProgressBarProps) {
    super(props);
    this._targetValue  = props.value;
    this._currentValue = props.value;
  }

  protected build(): void {
    const h = this.props.height ?? theme.size.barH;
    const r = this.props.rounded !== false ? h / 2 : 0;

    this._track = new Graphics();
    this._track.roundRect(0, 0, this.props.width, h, r)
      .fill({ color: this.props.trackColor ?? 0x8D6E63, alpha: 0.4 });
    this.addChild(this._track);

    this._fill = new Graphics();
    this.addChild(this._fill);

    this._drawFill(this._currentValue);
  }

  private _drawFill(value: number): void {
    const h = this.props.height ?? theme.size.barH;
    const r = this.props.rounded !== false ? h / 2 : 0;
    const w = Math.max(0, this.props.width * value);

    this._fill.clear();
    if (w > 0) {
      this._fill.roundRect(0, 0, w, h, r)
        .fill({ color: this.props.fillColor ?? theme.colour.water });
    }
  }

  override update(_ticker: Ticker): void {
    if (Math.abs(this._currentValue - this._targetValue) < 0.001) return;
    this._currentValue += (this._targetValue - this._currentValue) * theme.animation.lerpSpeed;
    this._drawFill(this._currentValue);
  }

  protected override onPropsChange(
    _prev: Readonly<ProgressBarProps>,
    next: Readonly<ProgressBarProps>,
  ): void {
    this._targetValue = next.value;
  }

  setValue(value: number): void {
    this.setProps({ value } as Partial<ProgressBarProps>);
  }
}
