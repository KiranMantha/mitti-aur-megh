import { Application, Graphics, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { StatBar } from '../molecules/StatBar';
import { SeasonBadge } from '../molecules/SeasonBadge';
import { Label } from '../atoms/Label';
import { gameStore, GameState } from '../../core/GameStore';
import { theme } from '../../theme';

export interface HUDProps extends ComponentProps {
  app: Application;
}

export class HUD extends Component<HUDProps> {
  private _waterBar!:    StatBar;
  private _dayLabel!:    Label;
  private _seasonBadge!: SeasonBadge;
  private _bg!:          Graphics;
  private _tick!:        (t: Ticker) => void;
  private readonly _unsubs: Array<() => void> = [];

  protected build(): void {
    const pad = theme.size.padding;
    const w   = 200;

    // Warm paper background for HUD panel
    this._bg = new Graphics();
    this._bg.roundRect(0, 0, w, 80, theme.size.radius)
      .fill({ color: theme.colour.surface, alpha: 0.82 })
      .stroke({ color: theme.colour.border, width: 1.5, alpha: 0.8 });
    this.addChild(this._bg);

    this._waterBar = new StatBar({
      x:     pad,
      y:     pad,
      label: 'Water',
      value: gameStore.get('waterLevel'),
      width: w - pad * 2,
    });
    this.addChild(this._waterBar);

    this._dayLabel = new Label({
      text:  `Day ${gameStore.get('dayCount')}`,
      size:  'sm',
      color: theme.colour.hudText,
      x:     pad,
      y:     44,
    });
    this.addChild(this._dayLabel);

    this._seasonBadge = new SeasonBadge({
      season: gameStore.get('season'),
      x:      pad,
      y:      62,
    });
    this.addChild(this._seasonBadge);

    // Store subscriptions
    this._unsubs.push(
      gameStore.on('waterLevel', (v: GameState['waterLevel']) => this._waterBar.setValue(v)),
      gameStore.on('dayCount',   (d: GameState['dayCount'])   => this._dayLabel.setText(`Day ${d}`)),
      gameStore.on('season',     (s: GameState['season'])     => this._seasonBadge.setSeason(s)),
    );

    this._tick = (t: Ticker) => this._waterBar.update(t);
    this.props.app.ticker.add(this._tick);
  }

  protected override teardown(): void {
    this.props.app.ticker.remove(this._tick);
    this._unsubs.forEach(u => u());
  }
}
