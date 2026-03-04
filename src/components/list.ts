import { Component, Size, Props, KeyPressEvent } from './component';
import { StyleConfig, applyStyle, DEFAULT_THEME } from '../styles/colors';

export interface ListProps extends Props {
  items: string[];
  selectedIndex?: number;
  onSelect?: (index: number, item: string) => void;
  showScrollbar?: boolean;
  maxHeight?: number;
}

export class List extends Component<ListProps> {
  private selectedIndex: number;
  private scrollOffset: number;

  constructor(props: ListProps) {
    super(props);
    this.selectedIndex = props.selectedIndex || 0;
    this.scrollOffset = 0;
  }

  calculateSize(available: Size): Size {
    const props = this.props;
    const padding = this.props.padding || 0;
    const items = props.items;

    let width = Math.max(...items.map(i => i.length));
    let height = Math.min(items.length, props.maxHeight || available.height);

    if (typeof props.width === 'number') {
      width = Math.max(width, props.width);
    }

    if (typeof props.height === 'number') {
      height = Math.min(height, props.height);
    }

    this.size = {
      width: width + padding * 2,
      height: height + padding * 2
    };

    return this.size;
  }

  private getVisibleItems(): string[] {
    const props = this.props;
    const items = props.items;
    const height = this.size.height - (this.props.padding || 0) * 2;
    
    if (items.length <= height) {
      this.scrollOffset = 0;
      return items;
    }

    if (this.selectedIndex >= this.scrollOffset + height) {
      this.scrollOffset = this.selectedIndex - height + 1;
    } else if (this.selectedIndex < this.scrollOffset) {
      this.scrollOffset = this.selectedIndex;
    }

    return items.slice(this.scrollOffset, this.scrollOffset + height);
  }

  render(): string {
    const props = this.props;
    const items = props.items;
    const padding = this.props.padding || 0;
    const width = this.size.width - padding * 2;
    const height = this.size.height - padding * 2;

    const visibleItems = this.getVisibleItems();
    const result: string[] = [];

    const padLeft = ' '.repeat(padding);
    const padRight = ' '.repeat(padding);

    for (let i = 0; i < height; i++) {
      const itemIndex = this.scrollOffset + i;
      const item = items[itemIndex];
      
      if (!item) {
        result.push(padLeft + ' '.repeat(width) + padRight);
        continue;
      }

      const isSelected = itemIndex === this.selectedIndex;
      const isHovered = this.isHovered() && i === (this.selectedIndex - this.scrollOffset);

      let style: StyleConfig = { ...props.style };

      if (isSelected) {
        style = { fg: DEFAULT_THEME.background, bg: DEFAULT_THEME.primary, styles: ['bold'] };
      } else if (isHovered) {
        style = { bg: DEFAULT_THEME.surface };
      }

      const displayText = item.padEnd(width);
      const styledText = applyStyle(displayText, style);

      result.push(padLeft + styledText + padRight);
    }

    return result.join('\n');
  }

  handleKeyPress(event: KeyPressEvent): boolean {
    const props = this.props;
    const items = props.items;

    if (items.length === 0) return false;

    if (event.key === 'ArrowUp') {
      if (this.selectedIndex > 0) {
        this.selectedIndex--;
        if (props.onSelect) props.onSelect(this.selectedIndex, items[this.selectedIndex]);
      }
      return true;
    }

    if (event.key === 'ArrowDown') {
      if (this.selectedIndex < items.length - 1) {
        this.selectedIndex++;
        if (props.onSelect) props.onSelect(this.selectedIndex, items[this.selectedIndex]);
      }
      return true;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      if (props.onSelect) props.onSelect(this.selectedIndex, items[this.selectedIndex]);
      return true;
    }

    if (event.key === 'Home') {
      this.selectedIndex = 0;
      if (props.onSelect) props.onSelect(this.selectedIndex, items[this.selectedIndex]);
      return true;
    }

    if (event.key === 'End') {
      this.selectedIndex = items.length - 1;
      if (props.onSelect) props.onSelect(this.selectedIndex, items[this.selectedIndex]);
      return true;
    }

    return false;
  }

  getSelectedIndex(): number {
    return this.selectedIndex;
  }

  setSelectedIndex(index: number): void {
    const props = this.props;
    this.selectedIndex = Math.max(0, Math.min(index, props.items.length - 1));
  }

  getSelectedItem(): string {
    const props = this.props;
    return props.items[this.selectedIndex] || '';
  }
}
