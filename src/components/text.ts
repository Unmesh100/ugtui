import { Component, Size, Position, Props } from './component';
import { StyleConfig, applyStyle } from '../styles/colors';

export interface TextProps extends Props {
  content: string;
  align?: 'left' | 'center' | 'right';
  wrap?: boolean;
}

export class Text extends Component<TextProps> {
  constructor(props: TextProps) {
    super(props);
  }

  calculateSize(available: Size): Size {
    const props = this.props;
    const content = props.content;
    const padding = this.props.padding || 0;

    let width = available.width - padding * 2;
    let height = available.height - padding * 2;

    if (typeof props.width === 'number') {
      width = Math.min(props.width, width);
    }

    const lines = props.wrap && typeof width === 'number' 
      ? this.wrapText(content, width)
      : content.split('\n');

    if (props.height === 'auto') {
      height = lines.length;
    } else if (typeof props.height === 'number') {
      height = Math.min(props.height, lines.length);
    }

    if (typeof props.width === 'number') {
      width = props.width;
    } else {
      width = Math.max(...lines.map(l => l.length));
    }

    this.size = {
      width: width + padding * 2,
      height: height + padding * 2
    };

    return this.size;
  }

  private wrapText(text: string, maxWidth: number): string[] {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let currentLine = '';

    words.forEach(word => {
      if (currentLine.length + word.length + 1 <= maxWidth) {
        currentLine += (currentLine ? ' ' : '') + word;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    });

    if (currentLine) lines.push(currentLine);

    return lines;
  }

  render(): string {
    const props = this.props;
    const content = props.content;
    const style = props.style;
    const padding = this.props.padding || 0;
    const width = this.size.width - padding * 2;
    const height = this.size.height - padding * 2;

    const lines = props.wrap ? this.wrapText(content, width) : content.split('\n');
    const result: string[] = [];

    const padLeft = ' '.repeat(padding);
    const padRight = ' '.repeat(padding);

    for (let i = 0; i < height; i++) {
      let line = lines[i] || '';
      
      if (props.align === 'center') {
        const spaces = Math.max(0, width - line.length);
        const leftSpaces = Math.floor(spaces / 2);
        line = ' '.repeat(leftSpaces) + line + ' '.repeat(spaces - leftSpaces);
      } else if (props.align === 'right') {
        line = ' '.repeat(Math.max(0, width - line.length)) + line;
      } else {
        line = line.padEnd(width, ' ');
      }

      const styledLine = style ? applyStyle(line, style) : line;
      result.push(padLeft + styledLine + padRight);
    }

    return result.join('\n');
  }
}
