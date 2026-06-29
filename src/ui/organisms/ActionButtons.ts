import { Application, Ticker } from 'pixi.js';
import { Component, ComponentProps } from '../../core/Component';
import { Button } from '../molecules/Button';
import { gameStore } from '../../core/GameStore';
import { theme } from '../../theme';

export interface ActionButtonsProps extends ComponentProps {
  app: Application;
}

export interface ActionButtonsEvents extends Record<string, unknown> {
  interact:      void;
  openInventory: void;
  openNotebook:  void;
}

export class ActionButtons extends Component<ActionButtonsProps, ActionButtonsEvents> {
  private _interactBtn!:  Button;
  private _notebookBtn!:  Button;
  private _tick!:         (t: Ticker) => void;

  protected build(): void {
    const sw   = this.props.app.screen.width;
    const sh   = this.props.app.screen.height;
    const bw   = 100;
    const bh   = 40;
    const gap  = theme.size.gap;
    const padR = 16;
    const padB = 20;

    this._interactBtn = new Button({
      label:  'Interact [E]',
      width:  bw,
      height: bh,
      color:  0x795548,
      x:      sw - padR - bw,
      y:      sh - padB - bh * 2 - gap,
    });
    this._interactBtn.onEvent('tap', () => this.emitEvent('interact', undefined as void));
    this.addChild(this._interactBtn);

    this._notebookBtn = new Button({
      label:  '📓 Notebook',
      width:  bw,
      height: bh,
      color:  0x5D4037,
      x:      sw - padR - bw,
      y:      sh - padB - bh,
    });
    this._notebookBtn.onEvent('tap', () => {
      gameStore.set('notebookOpen', true);
      this.emitEvent('openNotebook', undefined as void);
    });
    this.addChild(this._notebookBtn);

    this._tick = (t: Ticker) => {
      this._interactBtn.update(t);
      this._notebookBtn.update(t);
    };
    this.props.app.ticker.add(this._tick);
  }

  protected override teardown(): void {
    this.props.app.ticker.remove(this._tick);
  }
}
