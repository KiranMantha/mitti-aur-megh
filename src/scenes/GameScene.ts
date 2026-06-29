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

// Camera dead-zone: player walks freely within this fraction of screen width
// before the world scrolls. 0.30 = player can move in the middle 40% of screen.
const DEAD_ZONE_L = 0.30; // left edge of dead zone (fraction of screenW)
const DEAD_ZONE_R = 0.70; // right edge of dead zone

export class GameScene extends Scene {
  private _world!:   WorldRenderer;
  private _player!:  Player;
  private _tick!:    (t: Ticker) => void;
  private _cameraX = 0; // how much the world has scrolled

  constructor(app: Application) {
    super(app);
  }

  mount(): void {
    inputSystem.init();

    const template = new GameTemplate(this.app);
    this.addChild(template);

    this._world  = new WorldRenderer(this.app);
    this._player = new Player(this.app.screen.width, this.app.screen.height);

    template.worldLayer.addChild(this._world.view);
    this._world.characterLayer.addChild(this._player.view);

    template.hudSlot.addChild(new HUD({ app: this.app }));
    template.dialogSlot.addChild(new DialogSystem({ app: this.app }));
    template.joystickSlot.addChild(new Joystick({ app: this.app }));
    template.actionSlot.addChild(new ActionButtons({ app: this.app }));
    template.notebookSlot.addChild(new NotebookPanel({ app: this.app }));

    Promise.resolve().then(() => {
      gameStore.set('dialogQueue', [...OPENING_DIALOG]);
    });

    this._tick = (ticker: Ticker) => {
      this._player.update(ticker);
      this._updateCamera();
      this._world.update(ticker, this._cameraX, this._player.worldY);
    };
    this.app.ticker.add(this._tick);
  }

  private _updateCamera(): void {
    const sw      = this.app.screen.width;
    const leftEdge  = sw * DEAD_ZONE_L;
    const rightEdge = sw * DEAD_ZONE_R;

    // Current screen x of player
    const px = this._player.view.x;

    if (px < leftEdge) {
      // Player walked past the left dead-zone edge — scroll world right
      this._cameraX -= leftEdge - px;
      this._player.view.x = leftEdge;
    } else if (px > rightEdge) {
      // Player walked past the right dead-zone edge — scroll world left
      this._cameraX += px - rightEdge;
      this._player.view.x = rightEdge;
    }

    // Clamp camera so world edges don't scroll past viewport
    this._cameraX = Math.max(-800, Math.min(800, this._cameraX));

    // Sync player screen x so it stays consistent with world position
    this._player.screenX = this._player.view.x;
  }

  unmount(): void {
    this.app.ticker.remove(this._tick);
    super.unmount();
  }
}
