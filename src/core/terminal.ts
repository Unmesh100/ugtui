import { EOL } from 'os';
import * as fs from 'fs';

export interface Size {
  cols: number;
  rows: number;
}

export interface Position {
  x: number;
  y: number;
}

export class Terminal {
  private stdin: NodeJS.ReadStream;
  private stdout: NodeJS.WriteStream;
  private originalEcho: boolean;
  private originalRaw: boolean;
  private size: Size;
  private listeners: Map<string, Set<Function>>;
  private isRaw: boolean;

  constructor() {
    this.stdin = process.stdin;
    this.stdout = process.stdout;
    this.originalEcho = false;
    this.originalRaw = false;
    this.size = { cols: 80, rows: 24 };
    this.listeners = new Map();
    this.isRaw = false;
  }

  init(): void {
    if (!this.stdin.isTTY || !this.stdout.isTTY) {
      throw new Error('ugtui requires an interactive terminal. Please run in a TTY environment.');
    }

    this.originalRaw = this.stdin.isRaw;
    this.originalEcho = !this.stdin.isRaw;

    if (typeof this.stdin.setRawMode === 'function') {
      this.stdin.setRawMode(true);
    }
    this.stdin.resume();
    this.stdin.setEncoding('utf8');

    this.stdout.write('\x1b[?1049h\x1b[?25l');
    this.updateSize();
    this.isRaw = true;
  }

  cleanup(): void {
    if (this.isRaw && typeof this.stdin.setRawMode === 'function') {
      this.stdin.setRawMode(this.originalRaw);
      this.stdin.pause();
    }

    this.stdout.write('\x1b[?25h\x1b[?1049l');
  }

  updateSize(): void {
    if (this.stdout.isTTY) {
      this.size.cols = this.stdout.columns;
      this.size.rows = this.stdout.rows;
    } else {
      this.size = { cols: 80, rows: 24 };
    }
  }

  getSize(): Size {
    return { ...this.size };
  }

  moveTo(pos: Position): void {
    this.stdout.write(`\x1b[${pos.y + 1};${pos.x + 1}H`);
  }

  write(text: string): void {
    this.stdout.write(text);
  }

  clear(): void {
    this.stdout.write('\x1b[2J\x1b[H');
  }

  setStyle(style: string): void {
    this.stdout.write(style);
  }

  resetStyle(): void {
    this.stdout.write('\x1b[0m');
  }

  readKey(): string | null {
    try {
      const fd = (this.stdin as any).fd;
      if (fd === null || fd === undefined) return null;

      const buffer = Buffer.alloc(32);
      const bytesRead = fs.readSync(fd, buffer, 0, 32, null);
      if (bytesRead === 0) return null;
      return buffer.toString('utf8', 0, bytesRead);
    } catch (e) {
      return null;
    }
  }

  on(event: string, callback: Function): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  emit(event: string, data: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(cb => cb(data));
    }
  }

  isTTY(): boolean {
    return this.stdin.isTTY && this.stdout.isTTY;
  }
}
