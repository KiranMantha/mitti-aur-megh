import { Graphics } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';

export interface IconProps extends ComponentProps {
  frame:  string;
  size?:  number;
  tint?:  number;
  color?: number;
}

// Placeholder icon: colored rounded rectangle until real atlas is available.
export class Icon extends Component<IconProps> {
  private _rect!: Graphics;

  protected build(): void {
    const size  = this.props.size ?? 24;
    const color = this.props.color ?? this.props.tint ?? 0xAAAAAA;

    this._rect = new Graphics();
    this._rect.roundRect(0, 0, size, size, 4)
      .fill({ color, alpha: 0.9 });
    this.addChild(this._rect);
  }
}
