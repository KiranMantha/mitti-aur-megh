import { Application, Container } from 'pixi.js';
import { theme } from '../../theme';

/**
 * Layout descriptor — plain Container, not a Component.
 * Initialises slot containers synchronously in the constructor.
 * No logic, no store, no ticker.
 */
export class GameTemplate extends Container {
  readonly worldLayer:   Container;
  readonly hudSlot:      Container;
  readonly dialogSlot:   Container;
  readonly joystickSlot: Container;
  readonly actionSlot:   Container;
  readonly notebookSlot: Container;

  constructor(_app: Application) {
    super();
    this.sortableChildren = true;

    this.worldLayer = new Container();
    this.worldLayer.zIndex = theme.zIndex.terrain;
    this.addChild(this.worldLayer);

    this.hudSlot = new Container();
    this.hudSlot.x = 16;
    this.hudSlot.y = 16;
    this.hudSlot.zIndex = theme.zIndex.uiHUD;
    this.addChild(this.hudSlot);

    this.dialogSlot = new Container();
    this.dialogSlot.zIndex = theme.zIndex.uiDialog;
    this.addChild(this.dialogSlot);

    this.joystickSlot = new Container();
    this.joystickSlot.zIndex = theme.zIndex.uiHUD;
    this.addChild(this.joystickSlot);

    this.actionSlot = new Container();
    this.actionSlot.zIndex = theme.zIndex.uiHUD;
    this.addChild(this.actionSlot);

    this.notebookSlot = new Container();
    this.notebookSlot.zIndex = theme.zIndex.uiPanel;
    this.addChild(this.notebookSlot);
  }
}
