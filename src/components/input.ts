import { Component, Size, Props, KeyPressEvent } from './component';
import { StyleConfig, applyStyle, DEFAULT_THEME } from '../styles/colors';

export interface InputProps extends Props {
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  maxLength?: number;
  password?: boolean;
  disabled?: boolean;
}

export class Input extends Component<InputProps> {
  private value: string;
  private cursor: number;

  constructor(props: InputProps) {
    super(props);
    this.value = props.value || '';
    this.cursor = this.value.length;
  }

  calculateSize(available: Size): Size {
    const props = this.props;
    const padding = this.props.padding || 0;

    let width = props.maxLength || Math.min(available.width, 50);
    let height = 1;

    if (typeof props.width === 'number') {
      width = props.width;
    }

    if (typeof props.height === 'number') {
      height = props.height;
    }

    this.size = {
      width: width + padding * 2,
      height: height + padding * 2
    };

    return this.size;
  }

  render(): string {
    const props = this.props;
    const password = props.password;
    const disabled = props.disabled;
    const placeholder = props.placeholder || '';
    const padding = this.props.padding || 0;
    const width = this.size.width - padding * 2;
    const height = this.size.height - padding * 2;

    let displayValue = password ? '•'.repeat(this.value.length) : this.value;
    const maxLength = props.maxLength;

    if (maxLength && displayValue.length > maxLength) {
      displayValue = displayValue.slice(0, maxLength);
    }

    let displayContent = displayValue || placeholder;
    let style: StyleConfig = { ...props.style };

    if (disabled) {
      style = { fg: 'white', styles: ['dim'] };
    } else if (this.focused) {
      style = { fg: DEFAULT_THEME.primary };
    } else if (!this.value) {
      style = { fg: 'white', styles: ['dim'] };
    }

    const styledContent = applyStyle(displayContent.padEnd(width), style);
    const border = this.focused ? applyStyle('│', { fg: DEFAULT_THEME.primary }) : '│';

    const result: string[] = [];
    for (let i = 0; i < height; i++) {
      if (i === 0) {
        result.push(' '.repeat(padding) + (this.focused ? applyStyle('┌' + '─'.repeat(width) + '┐', { fg: DEFAULT_THEME.primary }) : '┌' + '─'.repeat(width) + '┐') + ' '.repeat(padding));
      } else if (i === height - 1) {
        result.push(' '.repeat(padding) + (this.focused ? applyStyle('└' + '─'.repeat(width) + '┘', { fg: DEFAULT_THEME.primary }) : '└' + '─'.repeat(width) + '┘') + ' '.repeat(padding));
      } else {
        result.push(' '.repeat(padding) + border + styledContent + border + ' '.repeat(padding));
      }
    }

    return result.join('\n');
  }

  focus(): void {
    this.focused = true;
    super.focus();
  }

  blur(): void {
    this.focused = false;
    super.blur();
  }

  handleKeyPress(event: KeyPressEvent): boolean {
    const props = this.props;

    if (props.disabled || !this.focused) return false;

    if (event.key === 'Backspace') {
      if (this.cursor > 0) {
        this.value = this.value.slice(0, -1);
        this.cursor--;
        if (props.onChange) props.onChange(this.value);
      }
      return true;
    }

    if (event.key === 'Delete') {
      if (this.cursor < this.value.length) {
        this.value = this.value.slice(0, this.cursor) + this.value.slice(this.cursor + 1);
        if (props.onChange) props.onChange(this.value);
      }
      return true;
    }

    if (event.key === 'ArrowLeft') {
      if (this.cursor > 0) this.cursor--;
      return true;
    }

    if (event.key === 'ArrowRight') {
      if (this.cursor < this.value.length) this.cursor++;
      return true;
    }

    if (event.key === 'Enter') {
      if (props.onSubmit) props.onSubmit(this.value);
      return true;
    }

    if (event.key.length === 1 && !event.ctrl && !event.alt) {
      const maxLength = props.maxLength;
      if (!maxLength || this.value.length < maxLength) {
        this.value += event.key;
        this.cursor++;
        if (props.onChange) props.onChange(this.value);
      }
      return true;
    }

    return false;
  }

  getValue(): string {
    return this.value;
  }

  setValue(value: string): void {
    this.value = value;
    this.cursor = value.length;
  }
}
