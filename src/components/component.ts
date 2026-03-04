import { EventEmitter, EventType, KeyPressEvent, MouseEvent } from '../core/events';

export type { KeyPressEvent, MouseEvent };
import { StyleConfig, Color } from '../styles/colors';

export interface Size {
  width: number;
  height: number;
}

export interface Position {
  x: number;
  y: number;
}

export type ComponentSize = Size;
export type ComponentPosition = Position;

export interface Props {
  id?: string;
  style?: StyleConfig;
  width?: number | 'auto';
  height?: number | 'auto';
  flex?: number;
  padding?: number;
  margin?: number;
  visible?: boolean;
}

export abstract class Component<T extends Props = Props> extends EventEmitter {
  protected props: T;
  protected parent: Component | null;
  protected children: Component[];
  protected position: Position;
  protected size: Size;
  protected focused: boolean;
  protected hovered: boolean;

  constructor(props: T = {} as T) {
    super();
    this.props = {
      visible: true,
      ...props
    };
    this.parent = null;
    this.children = [];
    this.position = { x: 0, y: 0 };
    this.size = { width: 0, height: 0 };
    this.focused = false;
    this.hovered = false;
  }

  setParent(parent: Component | null): void {
    this.parent = parent;
  }

  get id(): string | undefined {
    return this.props.id;
  }

  get isVisible(): boolean {
    return this.props.visible !== false;
  }

  addChild(child: Component): void {
    child.setParent(this);
    this.children.push(child);
  }

  removeChild(child: Component): void {
    const index = this.children.indexOf(child);
    if (index > -1) {
      this.children.splice(index, 1);
      child.setParent(null);
    }
  }

  getChildren(): Component[] {
    return [...this.children];
  }

  setPosition(pos: Position): void {
    this.position = pos;
  }

  getPosition(): Position {
    return { ...this.position };
  }

  setSize(size: Size): void {
    this.size = size;
  }

  getSize(): Size {
    return { ...this.size };
  }

  focus(): void {
    this.focused = true;
    this.emit('focus', {} as KeyPressEvent);
  }

  blur(): void {
    this.focused = false;
    this.emit('blur', {} as KeyPressEvent);
  }

  isFocused(): boolean {
    return this.focused;
  }

  setHovered(hovered: boolean): void {
    if (this.hovered !== hovered) {
      this.hovered = hovered;
      if (hovered) {
        this.emit('hover', {} as MouseEvent);
      }
    }
  }

  isHovered(): boolean {
    return this.hovered;
  }

  containsPoint(point: Position): boolean {
    return (
      point.x >= this.position.x &&
      point.x < this.position.x + this.size.width &&
      point.y >= this.position.y &&
      point.y < this.position.y + this.size.height
    );
  }

  abstract calculateSize(available: Size): Size;
  abstract render(): string;

  mount(): void {
    this.children.forEach(child => child.mount());
  }

  unmount(): void {
    this.children.forEach(child => child.unmount());
  }

  updateProps(props: Partial<T>): void {
    this.props = { ...this.props, ...props };
  }

  getProps(): T {
    return { ...this.props };
  }
}
