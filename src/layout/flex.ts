import { Component, Size, Position, Props } from '../components/component';

export interface FlexLayoutProps extends Props {
  direction?: 'row' | 'column';
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around';
  align?: 'flex-start' | 'flex-end' | 'center' | 'stretch';
  gap?: number;
}

export class FlexLayout extends Component<FlexLayoutProps> {
  constructor(props: FlexLayoutProps = {}) {
    super(props);
  }

  calculateSize(available: Size): Size {
    const props = this.props;
    const direction = props.direction || 'column';
    const gap = props.gap || 0;
    const padding = this.props.padding || 0;

    const visibleChildren = this.children.filter(c => c.isVisible);
    if (visibleChildren.length === 0) {
      this.size = { width: available.width, height: available.height };
      return this.size;
    }

    const contentWidth = available.width - padding * 2;
    const contentHeight = available.height - padding * 2;

    if (direction === 'row') {
      const totalGap = gap * (visibleChildren.length - 1);
      const availableForChildren = contentWidth - totalGap;

      const childSizes = visibleChildren.map(child => {
        const flex = child.getProps().flex || 1;
        const childWidth = Math.floor(availableForChildren * flex / visibleChildren.reduce((sum, c) => sum + (c.getProps().flex || 1), 0));
        return child.calculateSize({ width: childWidth, height: contentHeight });
      });

      const totalChildWidth = childSizes.reduce((sum, s) => sum + s.width, 0) + totalGap;
      const actualWidth = Math.max(contentWidth, totalChildWidth);
      const actualHeight = Math.max(...childSizes.map(s => s.height));

      let currentX = padding + this.calculateStartOffset(totalChildWidth, contentWidth, props.justify);

      visibleChildren.forEach((child, index) => {
        const childSize = childSizes[index];
        const yOffset = this.calculateChildOffset(childSize.height, actualHeight, props.align);
        child.setPosition({ x: currentX, y: padding + yOffset });
        currentX += childSize.width + gap;
      });

      this.size = { width: actualWidth + padding * 2, height: actualHeight + padding * 2 };

    } else {
      const totalGap = gap * (visibleChildren.length - 1);
      const availableForChildren = contentHeight - totalGap;

      const childSizes = visibleChildren.map(child => {
        const flex = child.getProps().flex || 1;
        const childHeight = Math.floor(availableForChildren * flex / visibleChildren.reduce((sum, c) => sum + (c.getProps().flex || 1), 0));
        return child.calculateSize({ width: contentWidth, height: childHeight });
      });

      const totalChildHeight = childSizes.reduce((sum, s) => sum + s.height, 0) + totalGap;
      const actualHeight = Math.max(contentHeight, totalChildHeight);
      const actualWidth = Math.max(...childSizes.map(s => s.width));

      let currentY = padding + this.calculateStartOffset(totalChildHeight, contentHeight, props.justify);

      visibleChildren.forEach((child, index) => {
        const childSize = childSizes[index];
        const xOffset = this.calculateChildOffset(childSize.width, actualWidth, props.align);
        child.setPosition({ x: padding + xOffset, y: currentY });
        currentY += childSize.height + gap;
      });

      this.size = { width: actualWidth + padding * 2, height: actualHeight + padding * 2 };
    }

    return this.size;
  }

  private calculateStartOffset(totalSize: number, availableSize: number, justify?: string): number {
    switch (justify) {
      case 'flex-end':
        return availableSize - totalSize;
      case 'center':
        return Math.floor((availableSize - totalSize) / 2);
      case 'space-between':
        return 0;
      case 'space-around':
        return 0;
      default:
        return 0;
    }
  }

  private calculateChildOffset(childSize: number, containerSize: number, align?: string): number {
    switch (align) {
      case 'flex-end':
        return containerSize - childSize;
      case 'center':
        return Math.floor((containerSize - childSize) / 2);
      case 'stretch':
        return 0;
      default:
        return 0;
    }
  }

  render(): string {
    const grid = this.createGrid();
    const props = this.props;

    this.children.forEach(child => {
      if (!child.isVisible) return;
      const pos = child.getPosition();
      const size = child.getSize();
      const lines = child.render().split('\n');

      for (let i = 0; i < lines.length && pos.y + i < grid.length; i++) {
        const line = lines[i];
        for (let j = 0; j < line.length && pos.x + j < grid[0].length; j++) {
          const y = pos.y + i;
          const x = pos.x + j;
          if (grid[y] && grid[y][x] && line[j] !== ' ') {
            grid[y][x] = line[j];
          }
        }
      }
    });

    return grid.map(row => row.join('')).join('\n');
  }

  private createGrid(): string[][] {
    const width = this.size.width;
    const height = this.size.height;
    return Array(height).fill(null).map(() => Array(width).fill(' '));
  }
}
