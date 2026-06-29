import { Application, Graphics, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { Label } from '../atoms/Label';
import { Button } from '../molecules/Button';
import { gameStore, GameState } from '../../core/GameStore';
import { theme } from '../../theme';

export interface NotebookPanelProps extends ComponentProps {
  app: Application;
}

export interface NotebookPanelEvents extends Record<string, unknown> {
  close: void;
}

const FIRST_ENTRY = {
  title: 'The Watershed',
  body:  `Rain falls on the Sahayadri hills and flows downward,
following the land's natural slope toward the Hiranya river.
Every structure we build must work WITH this flow, not against it.

The question is never "where do we put water?"
The question is always "where does water want to go?"

Study the cracks in the dry soil. They show you the old pathways.`,
};

export class NotebookPanel extends Component<NotebookPanelProps, NotebookPanelEvents> {
  private _panel!:      Graphics;
  private _closedX!:    number;
  private _openX!:      number;
  private _targetX!:    number;
  private _tick!:       (t: Ticker) => void;
  private readonly _unsubs: Array<() => void> = [];

  protected build(): void {
    const sw = this.props.app.screen.width;
    const sh = this.props.app.screen.height;
    const pw = Math.min(sw * 0.85, 480);

    this._closedX = sw;
    this._openX   = sw - pw;
    this._targetX = this._closedX;
    this.x        = this._closedX;

    // Panel background
    this._panel = new Graphics();
    this._panel.rect(0, 0, pw, sh)
      .fill({ color: theme.colour.surface, alpha: 0.97 })
      .stroke({ color: theme.colour.border, width: 2, alpha: 0.9 });
    this.addChild(this._panel);

    // Sketch placeholder
    const sketch = new Graphics();
    sketch.roundRect(theme.size.padding, theme.size.padding + 40, pw - theme.size.padding * 2, 120, 8)
      .fill({ color: 0xD4A880, alpha: 0.5 });
    this.addChild(sketch);

    const sketchLabel = new Label({
      text:  '[Watershed Sketch]',
      size:  'sm',
      color: theme.colour.muted,
      x:     theme.size.padding + 8,
      y:     theme.size.padding + 44 + 46,
    });
    this.addChild(sketchLabel);

    // Title
    const titleLabel = new Label({
      text:  FIRST_ENTRY.title,
      size:  'xl',
      color: 0x3E2723,
      x:     theme.size.padding,
      y:     theme.size.padding,
    });
    this.addChild(titleLabel);

    // Body
    const bodyLabel = new Label({
      text:  FIRST_ENTRY.body,
      size:  'sm',
      color: 0x4E342E,
      x:     theme.size.padding,
      y:     theme.size.padding + 40 + 120 + theme.size.gap * 2,
    });
    this.addChild(bodyLabel);

    // Close button
    const closeBtn = new Button({
      label:  '✕ Close',
      width:  80,
      height: 32,
      color:  0x8D6E63,
      x:      pw - 80 - theme.size.padding,
      y:      sh - 32 - theme.size.padding,
    });
    closeBtn.onEvent('tap', () => {
      gameStore.set('notebookOpen', false);
      this.emitEvent('close', undefined as void);
    });
    this.addChild(closeBtn);

    // Block world input when panel is open
    this.eventMode = 'static';

    this._unsubs.push(
      gameStore.on('notebookOpen', (open: GameState['notebookOpen']) => {
        this._targetX = open ? this._openX : this._closedX;
      }),
    );

    this._tick = (_t: Ticker) => {
      const dx = this._targetX - this.x;
      if (Math.abs(dx) > 0.5) {
        this.x += dx * 0.18;
      } else {
        this.x = this._targetX;
      }
    };
    this.props.app.ticker.add(this._tick);
  }

  protected override teardown(): void {
    this.props.app.ticker.remove(this._tick);
    this._unsubs.forEach(u => u());
  }
}
