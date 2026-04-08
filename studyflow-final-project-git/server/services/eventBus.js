class EventBus {
  constructor() {
    this.listeners = new Map();
  }

  subscribe(eventName, listener) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, []);
    }

    const current = this.listeners.get(eventName);
    current.push(listener);

    return () => {
      this.listeners.set(
        eventName,
        current.filter((item) => item !== listener)
      );
    };
  }

  publish(eventName, payload) {
    const listeners = this.listeners.get(eventName) || [];
    listeners.forEach((listener) => listener(payload));
  }
}

export const eventBus = new EventBus();
