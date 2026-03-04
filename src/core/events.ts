export type EventType = 'keypress' | 'click' | 'hover' | 'focus' | 'blur';

export interface KeyPressEvent {
  key: string;
  ctrl: boolean;
  alt: boolean;
  shift: boolean;
}

export interface MouseEvent {
  x: number;
  y: number;
  button: 'left' | 'middle' | 'right' | 'none';
  action: 'press' | 'release' | 'drag';
  ctrl: boolean;
  alt: boolean;
  shift: boolean;
}

export type EventCallback = (event: KeyPressEvent | MouseEvent) => void;

export class EventEmitter {
  private listeners: Map<EventType, Set<EventCallback>>;

  constructor() {
    this.listeners = new Map();
  }

  on(event: EventType, callback: EventCallback): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  off(event: EventType, callback: EventCallback): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.delete(callback);
    }
  }

  emit(event: EventType, data: KeyPressEvent | MouseEvent): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(cb => cb(data));
    }
  }

  removeAllListeners(event?: EventType): void {
    if (event) {
      this.listeners.delete(event);
    } else {
      this.listeners.clear();
    }
  }
}
