// A simple event emitter for handling global errors, like permission errors.
type Listener = (payload: any) => void;

class EventEmitter {
  private listeners: Record<string, Listener[]> = {};

  on(event: string, listener: Listener) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(listener);
  }

  off(event: string, listener: Listener) {
    if (!this.listeners[event]) {
      return;
    }
    this.listeners[event] = this.listeners[event].filter(l => l !== listener);
  }

  emit(event: string, payload: any) {
    if (!this.listeners[event]) {
      return;
    }
    this.listeners[event].forEach(listener => listener(payload));
  }
}

export const errorEmitter = new EventEmitter();
