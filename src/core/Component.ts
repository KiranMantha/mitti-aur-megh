import { Container, Ticker } from 'pixi.js';

export interface ComponentProps {
  x?:       number;
  y?:       number;
  alpha?:   number;
  visible?: boolean;
  zIndex?:  number;
}

export abstract class Component<
  P extends ComponentProps                         = ComponentProps,
  E extends Record<string, unknown>                = Record<string, never>,
> extends Container {

  protected props: Readonly<P>;
  private readonly _emitListeners = new Map<keyof E, Set<(data: unknown) => void>>();

  constructor(props: P) {
    super();
    this.props = Object.freeze({ ...props });

    if (props.x       !== undefined) this.x       = props.x;
    if (props.y       !== undefined) this.y       = props.y;
    if (props.alpha   !== undefined) this.alpha   = props.alpha;
    if (props.visible !== undefined) this.visible = props.visible;
    if (props.zIndex  !== undefined) this.zIndex  = props.zIndex;

    // Defer build() so subclass constructors finish first
    Promise.resolve().then(() => this.build());
  }

  protected abstract build(): void;

  update(_ticker: Ticker): void {}

  protected teardown(): void {}

  override destroy(): void {
    this.teardown();
    this._emitListeners.clear();
    super.destroy({ children: true });
  }

  setProps(next: Partial<P>): void {
    const prev = this.props;
    this.props = Object.freeze({ ...this.props, ...next });
    this.onPropsChange(prev, this.props);
  }

  protected onPropsChange(_prev: Readonly<P>, _next: Readonly<P>): void {}

  protected emitEvent<K extends keyof E>(event: K, data: E[K]): void {
    this._emitListeners.get(event)?.forEach(fn => fn(data));
  }

  onEvent<K extends keyof E>(event: K, fn: (data: E[K]) => void): () => void {
    if (!this._emitListeners.has(event)) {
      this._emitListeners.set(event, new Set());
    }
    this._emitListeners.get(event)!.add(fn as (data: unknown) => void);
    return () => this._emitListeners.get(event)!.delete(fn as (data: unknown) => void);
  }
}
