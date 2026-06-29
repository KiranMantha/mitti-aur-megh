import { Text, TextStyle } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { theme } from '../../theme';

export interface LabelProps extends ComponentProps {
  text:    string;
  size?:   keyof typeof theme.size;
  color?:  number;
  align?:  'left' | 'center' | 'right';
}

export class Label extends Component<LabelProps> {
  private _text!: Text;

  protected build(): void {
    this._text = new Text({
      text:  this.props.text,
      style: this.makeStyle(),
    });
    this.addChild(this._text);
  }

  private makeStyle(): Partial<TextStyle> {
    const size = this.props.size ? theme.size[this.props.size] : theme.size.md;
    return {
      fontFamily: 'serif',
      fontSize:   size,
      fill:       this.props.color ?? 0x3E2723,
      align:      this.props.align ?? 'left',
    };
  }

  protected override onPropsChange(
    prev: Readonly<LabelProps>,
    next: Readonly<LabelProps>,
  ): void {
    if (!this._text) return;
    if (prev.text !== next.text) this._text.text = next.text;
    if (prev.color !== next.color || prev.size !== next.size || prev.align !== next.align) {
      this._text.style = this.makeStyle();
    }
  }

  setText(text: string): void {
    this.setProps({ text } as Partial<LabelProps>);
  }
}
