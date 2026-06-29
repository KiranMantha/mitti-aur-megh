import { Application, Container, Graphics, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { DialogLine } from '../molecules/DialogLine';
import { Label } from '../atoms/Label';
import { gameStore, DialogEntry, GameState } from '../../core/GameStore';
import { theme } from '../../theme';

export interface DialogSystemProps extends ComponentProps {
  app: Application;
}

export interface DialogSystemEvents extends Record<string, unknown> {
  dialogComplete: void;
}

const BOX_HEIGHT = 140;
const PAD        = 14;

export class DialogSystem extends Component<DialogSystemProps, DialogSystemEvents> {
  private _bg!:           Graphics;
  private _content!:      Container;
  private _tapHint!:      Label;
  private _activeLine:    DialogLine | null = null;
  private _queue:         DialogEntry[] = [];
  private _tick!:         (t: Ticker) => void;
  private _hintT = 0;
  private readonly _unsubs: Array<() => void> = [];

  protected build(): void {
    const sw   = this.props.app.screen.width;
    const sh   = this.props.app.screen.height;
    const boxY = sh - BOX_HEIGHT;

    // Paper background — Graphics cannot have children in Pixi v8
    this._bg = new Graphics();
    this._bg.rect(0, 0, sw, BOX_HEIGHT)
      .fill({ color: theme.colour.surface, alpha: 0.96 });
    // Top border line only
    this._bg.rect(0, 0, sw, 2)
      .fill({ color: theme.colour.border, alpha: 0.8 });
    this._bg.y = boxY;
    this.addChild(this._bg);

    // Content container — receives dialog lines
    this._content = new Container();
    this._content.x = PAD;
    this._content.y = boxY + PAD;
    this.addChild(this._content);

    // "Tap to continue" hint — bottom-right of box, pulsing
    this._tapHint = new Label({
      text:  '▼ tap',
      size:  'xs',
      color: theme.colour.muted,
      x:     sw - 52,
      y:     boxY + BOX_HEIGHT - 20,
    });
    this._tapHint.alpha = 0;
    this.addChild(this._tapHint);

    this.visible    = false;
    this.eventMode  = 'static';
    this.on('pointerdown', () => this._onTap());

    this._unsubs.push(
      gameStore.on('dialogQueue', (q: GameState['dialogQueue']) => this._onQueueChange(q)),
    );

    this._tick = (t: Ticker) => {
      this._activeLine?.update(t);
      // Pulse tap hint when line is fully typed
      if (this._activeLine?.isDone) {
        this._hintT += t.deltaTime * 0.06;
        this._tapHint.alpha = 0.45 + Math.sin(this._hintT) * 0.45;
      } else {
        this._tapHint.alpha = 0;
        this._hintT = 0;
      }
    };
    this.props.app.ticker.add(this._tick);
  }

  private _onQueueChange(q: DialogEntry[]): void {
    this._queue = [...q];
    if (this._queue.length > 0 && !this._activeLine) {
      this.visible = true;
      this._showNext();
    }
  }

  private _showNext(): void {
    if (this._activeLine) {
      this._content.removeChild(this._activeLine);
      this._activeLine.destroy();
      this._activeLine = null;
    }

    if (this._queue.length === 0) {
      this.visible = false;
      this._tapHint.alpha = 0;
      this.emitEvent('dialogComplete', undefined as void);
      return;
    }

    const entry = this._queue.shift()!;
    this._activeLine = new DialogLine({
      speaker:  entry.speaker,
      text:     entry.text,
      portrait: entry.portrait,
    });
    this._content.addChild(this._activeLine);
  }

  private _onTap(): void {
    if (!this._activeLine) return;
    if (this._activeLine.isDone) {
      this._showNext();
    } else {
      this._activeLine.skip();
    }
  }

  protected override teardown(): void {
    this.props.app.ticker.remove(this._tick);
    this._unsubs.forEach(u => u());
  }
}
