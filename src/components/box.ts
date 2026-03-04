import { Component, Size, Position, Props } from './component';
import { StyleConfig, applyStyle } from '../styles/colors';

export interface BoxProps extends Props {
  border?: boolean;
  borderColor?: string;
  borderStyle?: 'single' | 'double' | 'rounded';
  title?: string;
}

export class Box extends Component<BoxProps> {
  constructor(props: BoxProps = {}) {
    super(props);
  }

  private getBorderChars(): { tl: string; tr: string; bl: string; br: string; h: string; v: string } {
    const style = this.props.borderStyle || 'single';
    switch (style) {
      case 'double':
        return { tl: '╔', tr: '╗', bl: '╚', br: '╝', h: '═', v: '║' };
      case 'rounded':
        return { tl: '╭', tr: '╮', bl: '╰', br: '╯', h: '─', v: '│' };
      default:
        return { tl: '┌', tr: '┐', bl: '└', br: '┘', h: '─', v: '│' };
    }
  }

  private renderBorder(): string[] {
    const chars = this.getBorderChars();
    const width = this.size.width;
    const height = this.size.height;
    const title = this.props.title;

    const lines: string[] = [];
    const padding = this.props.padding || 0;

    const topBorder = chars.tl + chars.h.repeat(width - 2) + chars.tr;
    let titleLine = '';
    
    if (title) {
      const titlePadding = Math.floor((width - 2 - title.length) / 2);
      titleLine = chars.v + ' '.repeat(titlePadding) + title + ' '.repeat(width - 2 - titlePadding - title.length) + chars.v;
    }

    lines.push(topBorder);
    if (titleLine) lines.push(titleLine);

    for (let i = 1; i < height - 1; i++) {
      lines.push(chars.v + ' '.repeat(width - 2) + chars.v);
    }

    const bottomBorder = chars.bl + chars.h.repeat(width - 2) + chars.br;
    lines.push(bottomBorder);

    return lines;
  }

  private renderChildren(): string[] {
    const width = this.size.width - 2 - (this.props.padding || 0) * 2;
    const height = this.size.height - 2 - (this.props.padding || 0) * 2;
    const padding = this.props.padding || 0;

    let grid: string[][] = Array(height).fill(null).map(() => Array(width).fill(' '));

    let xOffset = 0;
    this.children.forEach(child => {
      if (!child.isVisible) return;

      const childSize = child.getSize();
      const childPos = child.getPosition();
      
      const childLines = child.render().split('\n');
      
      for (let i = 0; i < childLines.length && i + childPos.y < height; i++) {
        const line = childLines[i];
        for (let j = 0; j < line.length && j + childPos.x < width; j++) {
          const y = childPos.y + i;
          const x = childPos.x + j;
          if (y >= 0 && y < height && x >= 0 && x < width) {
            grid[y][x] = line[j];
          }
        }
      }

      xOffset += childSize.width;
    });

    return grid.map(row => row.join(''));
  }

  calculateSize(available: Size): Size {
    const props = this.props;
    const hasBorder = props.border;
    const borderWidth = hasBorder ? 2 : 0;
    const padding = props.padding || 0;

    let width = available.width - borderWidth - padding * 2;
    let height = available.height - borderWidth - padding * 2;

    if (typeof props.width === 'number') {
      width = Math.min(props.width, width);
    }

    if (typeof props.height === 'number') {
      height = Math.min(props.height, height);
    }

    const childSizes = this.children
      .filter(c => c.isVisible)
      .map(child => child.calculateSize({ width, height }));

    if (childSizes.length > 0) {
      const maxChildWidth = Math.max(...childSizes.map(s => s.width));
      const maxChildHeight = Math.max(...childSizes.map(s => s.height));
      
      if (props.width === 'auto') {
        width = Math.max(width, maxChildWidth);
      }
      if (props.height === 'auto') {
        height = Math.max(height, maxChildHeight);
      }

      let yOffset = padding;
      this.children.forEach(child => {
        if (!child.isVisible) return;
        const childSize = child.getSize();
        child.setPosition({ x: padding, y: yOffset });
        yOffset += childSize.height;
      });
    }

    width = Math.max(width, hasBorder ? 2 : 0);
    height = Math.max(height, hasBorder ? 2 : 0);

    this.size = { 
      width: width + borderWidth + padding * 2, 
      height: height + borderWidth + padding * 2 
    };

    return this.size;
  }

  render(): string {
    const hasBorder = this.props.border;
    const style = this.props.style;

    if (hasBorder) {
      const borderLines = this.renderBorder();
      const childrenLines = this.renderChildren();

      const result: string[] = [];
      const padding = this.props.padding || 0;
      const childrenStart = padding + 1;

      for (let i = 0; i < borderLines.length; i++) {
        if (i === 0 || i === borderLines.length - 1) {
          result.push(style ? applyStyle(borderLines[i], style) : borderLines[i]);
        } else if (i === 1 && this.props.title) {
          result.push(style ? applyStyle(borderLines[i], style) : borderLines[i]);
        } else {
          const childIndex = i - childrenStart;
          const childLine = childrenLines[childIndex] || '';
          const fullLine = borderLines[i].slice(0, 1) + childLine + borderLines[i].slice(-1);
          result.push(style ? applyStyle(fullLine, style) : fullLine);
        }
      }

      return result.join('\n');
    } else {
      const childrenLines = this.renderChildren();
      return childrenLines.join('\n');
    }
  }
}
