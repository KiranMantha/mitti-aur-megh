import { Application, Graphics, Ticker } from 'pixi.js';
import { Scene } from './Scene';
import { theme } from '../theme';

export class SceneManager {
  current: Scene | null = null;
  private readonly fadeOverlay: Graphics;

  constructor(private readonly app: Application) {
    this.fadeOverlay = new Graphics();
    this.fadeOverlay.rect(0, 0, app.screen.width, app.screen.height)
      .fill({ color: 0x000000, alpha: 1 });
    this.fadeOverlay.zIndex = 9999;
    this.fadeOverlay.alpha = 0;
    app.stage.addChild(this.fadeOverlay);

    app.ticker.add((t: Ticker) => this.current?.update(t));
  }

  async goto(SceneClass: new (app: Application) => Scene): Promise<void> {
    if (this.current) {
      await this.fadeOut();
      this.current.unmount();
      this.app.stage.removeChild(this.current);
      this.current = null;
    }

    const next = new SceneClass(this.app);
    this.app.stage.addChildAt(next, 0);
    await next.mount();
    this.current = next;
    await this.fadeIn();
  }

  private fadeOut(): Promise<void> {
    return this.tween(this.fadeOverlay, 'alpha', 1, theme.animation.transitionMs);
  }

  private fadeIn(): Promise<void> {
    return this.tween(this.fadeOverlay, 'alpha', 0, theme.animation.transitionMs);
  }

  private tween(
    target: { alpha: number },
    prop: 'alpha',
    to: number,
    ms: number,
  ): Promise<void> {
    return new Promise(resolve => {
      const from = target[prop];
      const start = performance.now();

      const tick = () => {
        const t = Math.min((performance.now() - start) / ms, 1);
        target[prop] = from + (to - from) * t;
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          target[prop] = to;
          resolve();
        }
      };
      requestAnimationFrame(tick);
    });
  }
}
