import { Graphics } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { Label } from '../atoms/Label';
import { theme } from '../../theme';

type Season = 'summer' | 'monsoon' | 'postmonsoon' | 'winter';

export interface SeasonBadgeProps extends ComponentProps {
  season:      Season;
  showLabel?:  boolean;
}

const SEASON_LABELS: Record<Season, string> = {
  summer:      'Summer ☀',
  monsoon:     'Monsoon ☁',
  postmonsoon: 'Harvest 🌾',
  winter:      'Winter ❄',
};

export class SeasonBadge extends Component<SeasonBadgeProps> {
  private _bg!:    Graphics;
  private _label!: Label;

  protected build(): void {
    const color = theme.colour.season[this.props.season];

    this._bg = new Graphics();
    this._bg.roundRect(0, 0, 110, 22, 11)
      .fill({ color, alpha: 0.85 });
    this.addChild(this._bg);

    if (this.props.showLabel !== false) {
      this._label = new Label({
        text:  SEASON_LABELS[this.props.season],
        size:  'xs',
        color: 0x3E2723,
        x:     6,
        y:     3,
      });
      this.addChild(this._label);
    }
  }

  setSeason(season: Season): void {
    this.setProps({ season } as Partial<SeasonBadgeProps>);
  }

  protected override onPropsChange(
    _prev: Readonly<SeasonBadgeProps>,
    next: Readonly<SeasonBadgeProps>,
  ): void {
    if (!this._bg) return;
    const color = theme.colour.season[next.season];
    this._bg.clear();
    this._bg.roundRect(0, 0, 110, 22, 11).fill({ color, alpha: 0.85 });
    this._label?.setText(SEASON_LABELS[next.season]);
  }
}
