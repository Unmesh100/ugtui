import { Terminal, Size, Position } from './terminal';
import { Component } from '../components/component';
import { KeyPressEvent } from './events';

export interface AppOptions {
  fps?: number;
  debug?: boolean;
}

export class App {
  private terminal: Terminal;
  private root: Component | null;
  private running: boolean;
  private fps: number;
  private debug: boolean;
  private focusedComponent: Component | null;
  private keyPressListeners: Set<(event: KeyPressEvent) => void>;

  constructor(options: AppOptions = {}) {
    this.terminal = new Terminal();
    this.root = null;
    this.running = false;
    this.fps = options.fps || 60;
    this.debug = options.debug || false;
    this.focusedComponent = null;
    this.keyPressListeners = new Set();
  }

  mount(component: Component): void {
    this.root = component;
  }

  start(): void {
    if (!this.root) {
      throw new Error('No root component mounted');
    }

    this.terminal.init();
    this.running = true;

    this.root.mount();
    this.updateLayout();
    this.render();

    this.startEventLoop();
  }

  stop(): void {
    this.running = false;
    this.terminal.cleanup();
  }

  private updateLayout(): void {
    if (!this.root) return;

    const terminalSize = this.terminal.getSize();
    const size = { width: terminalSize.cols, height: terminalSize.rows };
    this.root.calculateSize(size);
    this.root.setPosition({ x: 0, y: 0 });
  }

  private render(): void {
    if (!this.root) return;

    this.terminal.moveTo({ x: 0, y: 0 });
    this.terminal.write(this.root.render());
  }

  private startEventLoop(): void {
    const interval = 1000 / this.fps;

    const loop = () => {
      if (!this.running) return;

      const key = this.terminal.readKey();
      if (key) {
        this.handleKeyPress(key);
      }

      this.updateLayout();
      this.render();

      setTimeout(loop, interval);
    };

    loop();
  }

  private handleKeyPress(keyStr: string): void {
    const event = this.parseKey(keyStr);
    
    this.keyPressListeners.forEach(listener => listener(event));

    if (this.focusedComponent && 'handleKeyPress' in this.focusedComponent) {
      const handled = (this.focusedComponent as any).handleKeyPress(event);
      if (!handled) {
        this.handleNavigation(event);
      }
    } else {
      this.handleNavigation(event);
    }

    if (event.key === 'q' || (event.ctrl && event.key === 'c')) {
      this.stop();
    }
  }

  private parseKey(keyStr: string): KeyPressEvent {
    let key = keyStr;
    let ctrl = false;
    let alt = false;
    let shift = false;

    if (keyStr.startsWith('\x1b[')) {
      const parts = keyStr.slice(2, -1).split(';');
      const code = parts[0];
      
      const specialKeys: Record<string, string> = {
        'A': 'ArrowUp',
        'B': 'ArrowDown',
        'C': 'ArrowRight',
        'D': 'ArrowLeft',
        'F': 'End',
        'H': 'Home',
        '2~': 'Insert',
        '3~': 'Delete',
        '5~': 'PageUp',
        '6~': 'PageDown'
      };

      key = specialKeys[code] || code;

      if (parts.length > 1) {
        if (parts[1] === '5') ctrl = true;
        if (parts[1] === '3') alt = true;
        if (parts[1] === '2') shift = true;
      }
    } else if (keyStr.startsWith('\x1b')) {
      alt = true;
      key = keyStr.slice(1);
    } else if (keyStr.charCodeAt(0) < 32) {
      ctrl = true;
      key = String.fromCharCode(keyStr.charCodeAt(0) + 64);
    }

    return { key, ctrl, alt, shift };
  }

  private handleNavigation(event: KeyPressEvent): void {
    if (!this.root) return;

    const navigableComponents = this.findNavigableComponents(this.root);
    if (navigableComponents.length === 0) return;

    let currentIndex = navigableComponents.indexOf(this.focusedComponent!);

    if (event.key === 'Tab') {
      event.shift ? currentIndex-- : currentIndex++;
      currentIndex = (currentIndex + navigableComponents.length) % navigableComponents.length;
    } else if (event.key === 'ArrowDown') {
      currentIndex = (currentIndex + 1) % navigableComponents.length;
    } else if (event.key === 'ArrowUp') {
      currentIndex = (currentIndex - 1 + navigableComponents.length) % navigableComponents.length;
    } else {
      return;
    }

    if (this.focusedComponent) {
      this.focusedComponent.blur();
    }

    this.focusedComponent = navigableComponents[currentIndex];
    this.focusedComponent.focus();
  }

  private findNavigableComponents(component: Component): Component[] {
    const navigable: Component[] = [];

    if ('handleKeyPress' in component) {
      navigable.push(component);
    }

    component.getChildren().forEach((child: Component) => {
      navigable.push(...this.findNavigableComponents(child));
    });

    return navigable;
  }

  onKeyPress(callback: (event: KeyPressEvent) => void): void {
    this.keyPressListeners.add(callback);
  }

  getTerminal(): Terminal {
    return this.terminal;
  }
}
