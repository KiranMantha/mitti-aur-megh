import { Application, Graphics, Ticker } from 'pixi.js';
import { Scene } from '../core/Scene';
import { Label } from '../ui/atoms/Label';
import { ProgressBar } from '../ui/atoms/ProgressBar';
import { theme } from '../theme';

export class LoadingScene extends Scene {
  private _bar!:      ProgressBar;
  private _label!:    Label;
  private _progress  = 0;
  private _tick!:    (t: Ticker) => void;
  private _onDone:   (() => void) | null = null;

  constructor(app: Application) {
    super(app);
  }

  mount(): void {
    const sw = this.app.screen.width;
    const sh = this.app.screen.height;

    // Dark warm background
    const bg = new Graphics();
    bg.rect(0, 0, sw, sh).fill({ color: 0x1A0F05 });
    this.addChild(bg);

    // Game title
    const title = new Label({
      text:  'Mitti aur Megh',
      size:  'xxl',
      color: theme.colour.border,
      x:     sw / 2 - 110,
      y:     sh / 2 - 80,
    });
    this.addChild(title);

    const sub = new Label({
      text:  'Soil and Sky',
      size:  'lg',
      color: theme.colour.muted,
      x:     sw / 2 - 50,
      y:     sh / 2 - 44,
    });
    this.addChild(sub);

    // Progress bar
    const barW = Math.min(320, sw - 80);
    this._bar = new ProgressBar({
      x:         (sw - barW) / 2,
      y:         sh / 2 + 10,
      width:     barW,
      height:    8,
      value:     0,
      fillColor: theme.colour.border,
    });
    this.addChild(this._bar);

    this._label = new Label({
      text:  'Loading…',
      size:  'sm',
      color: theme.colour.muted,
      x:     (sw - barW) / 2,
      y:     sh / 2 + 26,
    });
    this.addChild(this._label);

    // Simulate load progress
    const DURATION_MS = 1200;
    const startTime   = performance.now();

    this._tick = (ticker: Ticker) => {
      this._bar.update(ticker);

      const elapsed = performance.now() - startTime;
      this._progress = Math.min(elapsed / DURATION_MS, 1);
      this._bar.setValue(this._progress);

      if (this._progress >= 1 && this._onDone) {
        const cb = this._onDone;
        this._onDone = null;
        this.app.ticker.remove(this._tick);
        cb();
      }
    };
    this.app.ticker.add(this._tick);
  }

  onComplete(cb: () => void): void {
    this._onDone = cb;
  }

  unmount(): void {
    this.app.ticker.remove(this._tick);
    super.unmount();
  }
}
