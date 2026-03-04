import { Component, Size, Props, KeyPressEvent } from './component';
import { StyleConfig, applyStyle, DEFAULT_THEME, Color } from '../styles/colors';

export interface ButtonProps extends Props {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  activeColor?: Color;
  hoverColor?: Color;
}

export class Button extends Component<ButtonProps> {
  private active: boolean;

  constructor(props: ButtonProps) {
    super(props);
    this.active = false;
  }

  calculateSize(available: Size): Size {
    const props = this.props;
    const padding = this.props.padding || 0;
    const label = props.label;

    let width = label.length + 4;
    let height = 1;

    if (typeof props.width === 'number') {
      width = Math.max(width, props.width);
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
    const label = props.label;
    const padding = this.props.padding || 0;
    const disabled = props.disabled;
    
    let style: StyleConfig = { ...props.style };

    if (disabled) {
      style = { fg: 'white', styles: ['dim'] };
    } else if (this.active) {
      style = { fg: props.activeColor || DEFAULT_THEME.primary, styles: ['bold', 'reverse'] };
    } else if (this.isHovered()) {
      style = { fg: props.hoverColor || DEFAULT_THEME.text };
    }

    const width = this.size.width - padding * 2;
    const height = this.size.height - padding * 2;

    const paddedLabel = `[ ${label} ]`;
    const leftPad = Math.floor((width - paddedLabel.length) / 2);
    const rightPad = width - leftPad - paddedLabel.length;

    const line = ' '.repeat(leftPad) + paddedLabel + ' '.repeat(rightPad);
    const styledLine = applyStyle(line, style);

    const result: string[] = [];
    for (let i = 0; i < height; i++) {
      if (i === Math.floor(height / 2)) {
        result.push(' '.repeat(padding) + styledLine + ' '.repeat(padding));
      } else {
        result.push(' '.repeat(this.size.width));
      }
    }

    return result.join('\n');
  }

  handleKeyPress(event: KeyPressEvent): boolean {
    const props = this.props;

    if (props.disabled) return false;

    if ((event.key === 'Enter' || event.key === ' ') && this.focused) {
      this.active = true;
      setTimeout(() => {
        this.active = false;
        if (props.onPress) props.onPress();
      }, 100);
      return true;
    }

    return false;
  }
}
