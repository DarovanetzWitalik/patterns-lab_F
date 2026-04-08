export class TimerStore {
  constructor() {
    this.listeners = new Set();
    this.intervalId = null;
    this.state = {
      mode: 'focus',
      secondsLeft: 25 * 60,
      active: false,
      completedCycles: 0
    };
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit() {
    this.listeners.forEach((listener) => listener({ ...this.state }));
  }

  configure(minutes) {
    this.state.secondsLeft = minutes * 60;
    this.emit();
  }

  toggle() {
    this.state.active = !this.state.active;

    if (this.state.active) {
      this.intervalId = setInterval(() => this.tick(), 1000);
    } else if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.emit();
  }

  reset(minutes) {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.state = {
      ...this.state,
      active: false,
      secondsLeft: minutes * 60
    };

    this.emit();
  }

  tick() {
    if (!this.state.active) {
      return;
    }

    this.state.secondsLeft -= 1;

    if (this.state.secondsLeft <= 0) {
      clearInterval(this.intervalId);
      this.state.active = false;
      this.state.secondsLeft = 0;
      this.state.completedCycles += 1;
    }

    this.emit();
  }
}
