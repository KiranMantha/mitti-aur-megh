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

const PORTRAIT_SIZE = 52;
const GAP           = 10;

export class DialogLine extends Component<DialogLineProps, DialogLineEvents> {
  private _speakerLabel!: Label;
  private _bodyLabel!:    Label;
  private _charIndex  = 0;
  private _elapsed    = 0;
  private _done       = false;
  private _fullText   = '';

  protected build(): void {
    this._fullText = this.props.text;

    // Portrait — small warm oval placeholder
    if (this.props.portrait) {
      const portrait = new Graphics();
      // Oval frame
      portrait.roundRect(0, 0, PORTRAIT_SIZE, PORTRAIT_SIZE, 6)
        .fill({ color: 0xC4956A, alpha: 0.25 })
        .stroke({ color: theme.colour.border, width: 1.5, alpha: 0.7 });
      // Face silhouette hint
      portrait.ellipse(PORTRAIT_SIZE / 2, PORTRAIT_SIZE * 0.38, 10, 10)
        .fill({ color: 0x5C3820, alpha: 0.55 });
      portrait.rect(PORTRAIT_SIZE / 2 - 9, PORTRAIT_SIZE * 0.52, 18, 16)
        .fill({ color: 0x3A2010, alpha: 0.45 });
      this.addChild(portrait);
    }

    const xOffset = this.props.portrait ? PORTRAIT_SIZE + GAP : 0;

    if (this.props.speaker) {
      this._speakerLabel = new Label({
        text:  this.props.speaker,
        size:  'sm',
        color: theme.colour.border, // warm gold
        x:     xOffset,
        y:     2,
      });
      this.addChild(this._speakerLabel);
    }

    this._bodyLabel = new Label({
      text:  '',
      size:  'md',
      color: 0x2E1A0A,
      x:     xOffset,
      y:     this.props.speaker ? 20 : 8,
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

  get isDone(): boolean { return this._done; }
}
