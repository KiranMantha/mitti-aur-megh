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

// Layout constants — explicit so nothing overlaps
const PAD   = 10;
const W     = 196;
const BAR_Y = PAD;           // StatBar starts here; label ~18px + bar ~10px => ends at ~38
const DAY_Y = 42;            // Day label
const SEA_Y = 58;            // Season badge (22px tall)
const PANEL_H = SEA_Y + 22 + PAD; // 90px

export class HUD extends Component<HUDProps> {
  private _waterBar!:    StatBar;
  private _dayLabel!:    Label;
  private _seasonBadge!: SeasonBadge;
  private _bg!:          Graphics;
  private _tick!:        (t: Ticker) => void;
  private readonly _unsubs: Array<() => void> = [];

  protected build(): void {
    this._bg = new Graphics();
    this._bg.roundRect(0, 0, W, PANEL_H, theme.size.radius)
      .fill({ color: theme.colour.surface, alpha: 0.88 })
      .stroke({ color: theme.colour.border, width: 1.5, alpha: 0.75 });
    this.addChild(this._bg);

    this._waterBar = new StatBar({
      x:     PAD,
      y:     BAR_Y,
      label: 'Water',
      value: gameStore.get('waterLevel'),
      width: W - PAD * 2,
    });
    this.addChild(this._waterBar);

    this._dayLabel = new Label({
      text:  `Day ${gameStore.get('dayCount')}`,
      size:  'sm',
      color: theme.colour.hudText,
      x:     PAD,
      y:     DAY_Y,
    });
    this.addChild(this._dayLabel);

    this._seasonBadge = new SeasonBadge({
      season: gameStore.get('season'),
      x:      PAD,
      y:      SEA_Y,
    });
    this.addChild(this._seasonBadge);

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
