import { Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { Label } from '../atoms/Label';
import { ProgressBar } from '../atoms/ProgressBar';
import { theme } from '../../theme';

export interface StatBarProps extends ComponentProps {
  label:       string;
  value:       number;
  width:       number;
  fillColor?:  number;
  showValue?:  boolean;
}

export class StatBar extends Component<StatBarProps> {
  private _label!: Label;
  private _bar!:   ProgressBar;

  protected build(): void {
    this._label = new Label({
      text:  this.props.label,
      size:  'sm',
      color: theme.colour.hudText,
    });
    this.addChild(this._label);

    this._bar = new ProgressBar({
      x:         0,
      y:         18,
      width:     this.props.width,
      value:     this.props.value,
      fillColor: this.props.fillColor ?? theme.colour.water,
    });
    this.addChild(this._bar);
  }

  override update(ticker: Ticker): void {
    this._bar?.update(ticker);
  }

  setValue(value: number): void {
    this._bar?.setValue(value);
  }

  protected override onPropsChange(
    _prev: Readonly<StatBarProps>,
    next: Readonly<StatBarProps>,
  ): void {
    this._bar?.setValue(next.value);
    this._label?.setText(next.label);
  }
}
