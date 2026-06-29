import { Container, Ticker, Application } from 'pixi.js';
import { Component } from './Component';

export abstract class Scene extends Container {
  protected readonly app: Application;
  private readonly _components = new Set<Component>();

  constructor(app: Application) {
    super();
    this.app = app;
  }

  abstract mount(): Promise<void> | void;

  update(_ticker: Ticker): void {}

  unmount(): void {
    this._components.forEach(c => c.destroy());
    this._components.clear();
  }

  protected addComponent<T extends Component>(component: T): T {
    this._components.add(component);
    this.addChild(component);
    return component;
  }

  protected removeComponent(component: Component): void {
    this._components.delete(component);
    this.removeChild(component);
    component.destroy();
  }
}
