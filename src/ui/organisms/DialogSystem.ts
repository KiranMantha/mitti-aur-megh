import { Application, Container, Graphics, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { DialogLine } from '../molecules/DialogLine';
import { gameStore, DialogEntry, GameState } from '../../core/GameStore';
import { theme } from '../../theme';

export interface DialogSystemProps extends ComponentProps {
  app: Application;
}

export interface DialogSystemEvents extends Record<string, unknown> {
  dialogComplete: void;
}

export class DialogSystem extends Component<DialogSystemProps, DialogSystemEvents> {
  private _bg!:           Graphics;
  private _content!:      Container;
  private _activeLine:    DialogLine | null = null;
  private _queue:         DialogEntry[] = [];
  private _tick!:         (t: Ticker) => void;
  private readonly _unsubs: Array<() => void> = [];

  private readonly _BOX_HEIGHT = 110;

  protected build(): void {
    const sw = this.props.app.screen.width;
    const sh = this.props.app.screen.height;
    const boxY = sh - this._BOX_HEIGHT;

    // Paper-texture background (Graphics cannot have children in v8)
    this._bg = new Graphics();
    this._bg.rect(0, 0, sw, this._BOX_HEIGHT)
      .fill({ color: theme.colour.surface, alpha: 0.95 })
      .stroke({ color: theme.colour.border, width: 2, alpha: 0.9 });
    this._bg.y = boxY;
    this.addChild(this._bg);

    // Separate content container for dialog lines
    this._content = new Container();
    this._content.y = boxY;
    this.addChild(this._content);

    this.visible = false;
    this.eventMode = 'static';
    this.on('pointerdown', () => this._onTap());

    this._unsubs.push(
      gameStore.on('dialogQueue', (q: GameState['dialogQueue']) => this._onQueueChange(q)),
    );

    this._tick = (t: Ticker) => this._activeLine?.update(t);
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
      this.emitEvent('dialogComplete', undefined as void);
      return;
    }

    const entry = this._queue.shift()!;
    this._activeLine = new DialogLine({
      speaker:  entry.speaker,
      text:     entry.text,
      portrait: entry.portrait,
      x:        theme.size.padding,
      y:        theme.size.padding,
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
