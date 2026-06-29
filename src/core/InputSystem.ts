export interface InputState {
  moveX:    number;
  moveY:    number;
  interact: boolean;
  sprint:   boolean;
}

class InputSystem {
  readonly state: InputState = { moveX: 0, moveY: 0, interact: false, sprint: false };
  private readonly keys = new Set<string>();
  private joystickX = 0;
  private joystickY = 0;

  init(): void {
    window.addEventListener('keydown', e => this.keys.add(e.code));
    window.addEventListener('keyup',   e => this.keys.delete(e.code));
  }

  setJoystickInput(x: number, y: number): void {
    this.joystickX = x;
    this.joystickY = y;
  }

  update(): void {
    const hasKey = this.keys.size > 0;

    if (hasKey) {
      this.state.moveX = (this.keys.has('ArrowRight') || this.keys.has('KeyD') ? 1 : 0)
                       - (this.keys.has('ArrowLeft')  || this.keys.has('KeyA') ? 1 : 0);
      this.state.moveY = (this.keys.has('ArrowDown')  || this.keys.has('KeyS') ? 1 : 0)
                       - (this.keys.has('ArrowUp')    || this.keys.has('KeyW') ? 1 : 0);
    } else {
      this.state.moveX = this.joystickX;
      this.state.moveY = this.joystickY;
    }

    this.state.interact = this.keys.has('Space') || this.keys.has('KeyE');
    this.state.sprint   = this.keys.has('ShiftLeft');
  }
}

export const inputSystem = new InputSystem();
