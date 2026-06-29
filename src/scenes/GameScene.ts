import { Application, Ticker } from 'pixi.js';
import { Scene } from '../core/Scene';
import { GameTemplate } from '../ui/templates/GameTemplate';
import { HUD } from '../ui/organisms/HUD';
import { Joystick } from '../ui/organisms/Joystick';
import { DialogSystem } from '../ui/organisms/DialogSystem';
import { ActionButtons } from '../ui/organisms/ActionButtons';
import { NotebookPanel } from '../ui/organisms/NotebookPanel';
import { WorldRenderer } from '../world/WorldRenderer';
import { Player } from '../world/Player';
import { inputSystem } from '../core/InputSystem';
import { gameStore } from '../core/GameStore';

const OPENING_DIALOG = [
  {
    speaker:  'Aajoba',
    portrait: 'portrait-aajoba',
    text: 'Beta, I ran out of time. But you have what I never did — young hands and a fresh mind.',
  },
  {
    speaker:  'Aajoba',
    portrait: 'portrait-aajoba',
    text: 'This land is thirsty. It has been for four years. But it remembers water. Help it remember.',
  },
  {
    speaker:  'Aajoba',
    portrait: 'portrait-aajoba',
    text: 'Start with the notebook. Everything I learned is in there. Begin where I left off.',
  },
  {
    speaker:  null,
    portrait: null,
    text: '[ Tap to explore Hiranyapur ]',
  },
];

export class GameScene extends Scene {
  private _world!:  WorldRenderer;
  private _player!: Player;
  private _tick!:   (t: Ticker) => void;

  constructor(app: Application) {
    super(app);
  }

  mount(): void {
    inputSystem.init();

    // Template — synchronous construction, slots available immediately
    const template = new GameTemplate(this.app);
    this.addChild(template);

    // World renderer + player
    this._world  = new WorldRenderer(this.app);
    this._player = new Player(this.app.screen.width, this.app.screen.height);

    template.worldLayer.addChild(this._world.view);
    this._world.characterLayer.addChild(this._player.view);

    // Organisms — added synchronously (their own build() defers internally, that's fine)
    template.hudSlot.addChild(new HUD({ app: this.app }));
    template.dialogSlot.addChild(new DialogSystem({ app: this.app }));
    template.joystickSlot.addChild(new Joystick({ app: this.app }));
    template.actionSlot.addChild(new ActionButtons({ app: this.app }));
    template.notebookSlot.addChild(new NotebookPanel({ app: this.app }));

    // Push opening dialog after the DialogSystem's build() defers
    // DialogSystem subscribes to dialogQueue in build(), so we need to wait
    // one microtask for all deferred build() calls to complete.
    Promise.resolve().then(() => {
      gameStore.set('dialogQueue', [...OPENING_DIALOG]);
    });

    // Game loop
    this._tick = (ticker: Ticker) => {
      this._player.update(ticker);
      this._world.update(ticker, this._player.worldX, this._player.worldY);
    };
    this.app.ticker.add(this._tick);
  }

  unmount(): void {
    this.app.ticker.remove(this._tick);
    super.unmount();
  }
}
