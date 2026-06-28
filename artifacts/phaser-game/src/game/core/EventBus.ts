export class EventBus {
  private listeners: Map<string, Function[]> = new Map();

  on(eventName: string, callback: Function) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, []);
    }
    this.listeners.get(eventName)!.push(callback);
  }

  emit(eventName: string, data?: unknown) {
    const callbacks = this.listeners.get(eventName);
    if (!callbacks) return;
    for (const callback of callbacks) {
      callback(data);
    }
  }

  off(eventName: string, callback: Function) {
    const callbacks = this.listeners.get(eventName);
    if (!callbacks) return;
    this.listeners.set(
      eventName,
      callbacks.filter((cb) => cb !== callback)
    );
  }
}
