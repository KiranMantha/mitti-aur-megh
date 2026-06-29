import { Graphics, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { Label } from '../atoms/Label';
import { theme } from '../../theme';

export interface DialogLineProps extends ComponentProps {
  speaker:   string | null;
  text:      string;
  portrait?: string | null;
  speed?:    number;
}

export interface DialogLineEvents extends Record<string, unknown> {
  typingDone: void;
}

export class DialogLine extends Component<DialogLineProps, DialogLineEvents> {
  private _speakerLabel!: Label;
  private _bodyLabel!:    Label;
  private _portraitRect!: Graphics;
  private _charIndex  = 0;
  private _elapsed    = 0;
  private _done       = false;
  private _fullText   = '';

  protected build(): void {
    this._fullText = this.props.text;

    // Portrait placeholder rect
    if (this.props.portrait) {
      this._portraitRect = new Graphics();
      this._portraitRect.roundRect(0, 0, theme.size.avatarMd, theme.size.avatarMd, 8)
        .fill({ color: 0x8D6E63, alpha: 0.8 });
      this.addChild(this._portraitRect);
    }

    const xOffset = this.props.portrait ? theme.size.avatarMd + theme.size.gap : 0;

    if (this.props.speaker) {
      this._speakerLabel = new Label({
        text:  this.props.speaker,
        size:  'sm',
        color: theme.colour.border,
        x:     xOffset,
        y:     0,
      });
      this.addChild(this._speakerLabel);
    }

    this._bodyLabel = new Label({
      text:  '',
      size:  'md',
      color: 0x3E2723,
      x:     xOffset,
      y:     this.props.speaker ? 20 : 0,
    });
    this.addChild(this._bodyLabel);
  }

  override update(ticker: Ticker): void {
    if (this._done) return;

    const speed = this.props.speed ?? theme.animation.typewriterMs;
    this._elapsed += ticker.deltaMS;

    const newIndex = Math.min(
      Math.floor(this._elapsed / speed),
      this._fullText.length,
    );

    if (newIndex !== this._charIndex) {
      this._charIndex = newIndex;
      this._bodyLabel.setText(this._fullText.slice(0, this._charIndex));

      if (this._charIndex >= this._fullText.length) {
        this._done = true;
        this.emitEvent('typingDone', undefined as void);
      }
    }
  }

  skip(): void {
    this._charIndex = this._fullText.length;
    this._bodyLabel.setText(this._fullText);
    this._done = true;
    this.emitEvent('typingDone', undefined as void);
  }

  get isDone(): boolean {
    return this._done;
  }
}
