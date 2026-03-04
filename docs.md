# ugtui Documentation

> A beautiful terminal UI framework for Node.js

---

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Core Concepts](#core-concepts)
- [Components](#components)
- [Layout System](#layout-system)
- [Styling](#styling)
- [Examples](#examples)
- [API Reference](#api-reference)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Troubleshooting](#troubleshooting)

---

## Installation

### Install from npm (Recommended)

```bash
npm install ugtui
```

### Install from local

```bash
npm install /path/to/ugtui
```

### Requirements

- Node.js 14.0.0 or higher
- Interactive terminal (TTY)

---

## Quick Start

### Your First App

Create a file `app.js`:

```javascript
const { App, Box, Text, Button } = require('ugtui');

const app = new App();

const title = new Text({
  content: 'Hello, ugtui!',
  style: { fg: 'green', styles: ['bold'] },
  padding: 1
});

const button = new Button({
  label: 'Click Me!',
  padding: 1,
  onPress: () => console.log('Button clicked!')
});

const box = new Box({
  border: true,
  borderStyle: 'rounded',
  title: ' My App ',
  style: { fg: 'blue' }
});

box.addChild(title);
box.addChild(button);

app.mount(box);
app.start();
```

Run it:

```bash
node app.js
```

**Output:**

```
┌──────────────────────────────┐
│       My App                 │
│  Hello, ugtui!               │
│                              │
│  [ Click Me! ]               │
└──────────────────────────────┘
```

---

## Core Concepts

### Components

ugtui is built around **components** - reusable building blocks that you compose to create your UI.

### App

The `App` class manages your entire application:

```javascript
const app = new App({ fps: 60 });

app.mount(rootComponent);  // Mount your UI
app.start();              // Start the event loop
app.stop();               // Stop the application
```

### Component Lifecycle

1. **Create** - Instantiate component with props
2. **Mount** - Add to parent component
3. **Calculate Size** - Determine dimensions
4. **Render** - Generate text output
5. **Unmount** - Remove from parent

### Props

All components accept common props:

| Prop | Type | Description |
|------|------|-------------|
| `id` | `string` | Unique identifier |
| `style` | `StyleConfig` | Styling (colors, effects) |
| `width` | `number \| 'auto'` | Component width |
| `height` | `number \| 'auto'` | Component height |
| `padding` | `number` | Internal spacing |
| `visible` | `boolean` | Whether component is visible |

---

## Components

### Box

A container with optional borders and titles.

```javascript
const box = new Box({
  border: true,
  borderStyle: 'rounded',  // 'single', 'double', 'rounded'
  title: 'Container',
  padding: 2,
  style: { fg: 'blue' }
});

box.addChild(component);
```

**Example Output (rounded):**

```
╭─────────────────────╮
│   Container         │
│                     │
│   Your content      │
│   here              │
│                     │
╰─────────────────────╯
```

### Text

Displays text with alignment and wrapping.

```javascript
const text = new Text({
  content: 'Hello, World!',
  align: 'center',  // 'left', 'center', 'right'
  wrap: true,
  style: { fg: 'green', styles: ['bold'] }
});
```

**Alignments:**

- `left` - Text aligned to left
- `center` - Text centered
- `right` - Text aligned to right

### Button

An interactive button with click handling.

```javascript
const button = new Button({
  label: 'Submit',
  padding: 1,
  disabled: false,
  activeColor: 'blue',
  hoverColor: 'white',
  onPress: () => {
    console.log('Button pressed!');
  }
});
```

**States:**
- **Normal** - Default appearance
- **Hovered** - When mouse/focused
- **Active** - When pressed
- **Disabled** - Cannot be clicked

### Input

A text input field with validation.

```javascript
const input = new Input({
  value: '',
  placeholder: 'Enter text...',
  password: false,
  maxLength: 50,
  disabled: false,
  onChange: (value) => {
    console.log('Typing:', value);
  },
  onSubmit: (value) => {
    console.log('Submitted:', value);
  }
});
```

**Methods:**

```javascript
// Get current value
const value = input.getValue();

// Set value programmatically
input.setValue('New value');

// Focus input
input.focus();
```

### List

A scrollable list of selectable items.

```javascript
const list = new List({
  items: ['Option 1', 'Option 2', 'Option 3'],
  selectedIndex: 0,
  maxHeight: 10,
  showScrollbar: true,
  onSelect: (index, item) => {
    console.log(`Selected: ${item} (index ${index})`);
  }
});
```

**Methods:**

```javascript
// Get selected index
const index = list.getSelectedIndex();

// Set selected index
list.setSelectedIndex(2);

// Get selected item
const item = list.getSelectedItem();
```

**Navigation:**
- Arrow Up/Down - Navigate items
- Enter - Select item
- Home/End - Jump to start/end

---

## Layout System

### FlexLayout

Flexible container layout similar to CSS Flexbox.

```javascript
const layout = new FlexLayout({
  direction: 'row',      // 'row' or 'column'
  justify: 'center',    // 'flex-start', 'flex-end', 'center', 'space-between', 'space-around'
  align: 'center',      // 'flex-start', 'flex-end', 'center', 'stretch'
  gap: 2,
  padding: 1
});

layout.addChild(component1);
layout.addChild(component2);
```

### Direction

- `row` - Horizontal layout (left to right)
- `column` - Vertical layout (top to bottom)

### Justify

Controls how children are distributed along main axis:

- `flex-start` - Children at start
- `flex-end` - Children at end
- `center` - Children centered
- `space-between` - Equal space between
- `space-around` - Equal space around

### Align

Controls how children are aligned on cross axis:

- `flex-start` - Children at start
- `flex-end` - Children at end
- `center` - Children centered
- `stretch` - Children stretch to fill

### Example Layouts

#### Vertical Layout

```javascript
const vertical = new FlexLayout({
  direction: 'column',
  gap: 1
});

vertical.addChild(new Text({ content: 'Title' }));
vertical.addChild(new Button({ label: 'Button' }));
```

**Output:**
```
Title
[Button]
```

#### Horizontal Layout

```javascript
const horizontal = new FlexLayout({
  direction: 'row',
  gap: 2,
  justify: 'center'
});

horizontal.addChild(new Button({ label: 'A' }));
horizontal.addChild(new Button({ label: 'B' }));
horizontal.addChild(new Button({ label: 'C' }));
```

**Output:**
```
[A]  [B]  [C]
```

---

## Styling

### Colors

#### Basic Colors

- `black`, `red`, `green`, `yellow`
- `blue`, `magenta`, `cyan`, `white`

#### Bright Colors

- `brightBlack`, `brightRed`, `brightGreen`
- `brightYellow`, `brightBlue`, `brightMagenta`
- `brightCyan`, `brightWhite`

### Text Styles

| Style | Effect |
|-------|---------|
| `bold` | Bold text |
| `dim` | Dimmed text |
| `italic` | Italic text |
| `underline` | Underlined text |
| `blink` | Blinking text |
| `reverse` | Reversed colors |
| `hidden` | Hidden text |

### Style Object

```javascript
{
  fg: 'blue',              // Foreground color
  bg: 'white',             // Background color (optional)
  styles: ['bold', 'underline']  // Array of styles
}
```

### Examples

#### Bold Green Text

```javascript
new Text({
  content: 'Success!',
  style: { fg: 'green', styles: ['bold'] }
});
```

#### Underlined Blue Text

```javascript
new Text({
  content: 'Link',
  style: { fg: 'blue', styles: ['underline'] }
});
```

#### White on Blue Background

```javascript
new Text({
  content: 'Inverted',
  style: { fg: 'white', bg: 'blue' }
});
```

#### Multiple Styles

```javascript
new Text({
  content: 'Important!',
  style: {
    fg: 'red',
    bg: 'white',
    styles: ['bold', 'underline']
  }
});
```

### Default Theme

```javascript
{
  primary: 'blue',
  secondary: 'magenta',
  success: 'green',
  danger: 'red',
  warning: 'yellow',
  muted: 'white',
  background: 'black',
  surface: 'brightBlack',
  text: 'white',
  textSecondary: 'brightWhite'
}
```

Use theme colors in your components:

```javascript
const DEFAULT_THEME = require('ugtui').DEFAULT_THEME;

new Text({
  content: 'Important',
  style: { fg: DEFAULT_THEME.primary, styles: ['bold'] }
});
```

---

## Examples

### Example 1: Simple Counter

```javascript
const { App, Box, Text, Button, FlexLayout } = require('ugtui');

const app = new App();
let count = 0;

const counterText = new Text({
  content: `Count: ${count}`,
  style: { fg: 'green', styles: ['bold'] },
  padding: 1
});

const incrementButton = new Button({
  label: 'Increment (+)',
  onPress: () => {
    count++;
    counterText.updateProps({ content: `Count: ${count}` });
  }
});

const decrementButton = new Button({
  label: 'Decrement (-)',
  onPress: () => {
    count--;
    counterText.updateProps({ content: `Count: ${count}` });
  }
});

const buttons = new FlexLayout({
  direction: 'row',
  gap: 2,
  justify: 'center'
});

buttons.addChild(incrementButton);
buttons.addChild(decrementButton);

const content = new FlexLayout({
  direction: 'column',
  gap: 1,
  align: 'center'
});

content.addChild(counterText);
content.addChild(buttons);

const box = new Box({
  border: true,
  borderStyle: 'rounded',
  title: ' Counter '
});

box.addChild(content);

app.mount(box);
app.start();
```

### Example 2: Todo List

```javascript
const { App, Box, Text, Input, List, FlexLayout } = require('ugtui');

const app = new App();
const todos = ['Task 1', 'Task 2', 'Task 3'];

const input = new Input({
  placeholder: 'Add a todo...',
  onSubmit: (value) => {
    if (value.trim()) {
      todos.push(value);
      list.updateProps({ items: [...todos] });
      input.setValue('');
      statusText.updateProps({ content: `Added: ${value}` });
    }
  }
});

const list = new List({
  items: todos,
  maxHeight: 10,
  onSelect: (index, item) => {
    todos.splice(index, 1);
    list.updateProps({ items: [...todos] });
    statusText.updateProps({ content: `Removed: ${item}` });
  }
});

const statusText = new Text({
  content: 'Press Enter to add todo',
  style: { fg: 'green' },
  padding: 1
});

const content = new FlexLayout({
  direction: 'column',
  gap: 1,
  padding: 1
});

content.addChild(input);
content.addChild(list);
content.addChild(statusText);

const box = new Box({
  border: true,
  borderStyle: 'double',
  title: ' Todo List '
});

box.addChild(content);

app.mount(box);
app.start();
```

### Example 3: Login Form

```javascript
const { App, Box, Text, Input, Button, FlexLayout } = require('ugtui');

const app = new App();

const title = new Text({
  content: '🔐 Login',
  style: { fg: 'blue', styles: ['bold'] },
  padding: 1
});

const usernameInput = new Input({
  placeholder: 'Username',
  padding: 1
});

const passwordInput = new Input({
  placeholder: 'Password',
  password: true,
  padding: 1
});

const loginButton = new Button({
  label: 'Login',
  padding: 1,
  onPress: () => {
    const username = usernameInput.getValue();
    const password = passwordInput.getValue();
    console.log(`Login attempt: ${username} / ${password}`);
  }
});

const form = new FlexLayout({
  direction: 'column',
  gap: 1,
  padding: 1
});

form.addChild(usernameInput);
form.addChild(passwordInput);
form.addChild(loginButton);

const box = new Box({
  border: true,
  borderStyle: 'rounded',
  title: ' Welcome '
});

box.addChild(title);
box.addChild(form);

app.mount(box);
app.start();
```

### Example 4: Menu System

```javascript
const { App, Box, Text, List, Button, FlexLayout } = require('ugtui');

const app = new App();

const menuItems = [
  '📁 File Explorer',
  '📝 Text Editor',
  '🖼️ Image Viewer',
  '📊 Dashboard',
  '⚙️ Settings',
  '🔍 Search',
  '❓ Help',
  '❌ Exit'
];

const menuList = new List({
  items: menuItems,
  width: 30,
  maxHeight: 10,
  onSelect: (index, item) => {
    statusText.updateProps({ 
      content: `Selected: ${item} (Option ${index + 1})` 
    });
  }
});

const exitButton = new Button({
  label: 'Quit (q)',
  padding: 1,
  onPress: () => {
    app.stop();
  }
});

const statusText = new Text({
  content: 'Use arrow keys to navigate, Enter to select',
  style: { fg: 'white', styles: ['dim'] },
  padding: 1
});

const content = new FlexLayout({
  direction: 'column',
  gap: 1,
  padding: 1,
  align: 'center'
});

content.addChild(menuList);
content.addChild(exitButton);
content.addChild(statusText);

const box = new Box({
  border: true,
  borderStyle: 'rounded',
  title: ' Main Menu ',
  style: { fg: 'blue' }
});

box.addChild(content);

app.mount(box);
app.start();
```

---

## API Reference

### App

#### Constructor

```javascript
const app = new App(options);
```

**Options:**
- `fps` (number) - Frame rate (default: 60)
- `debug` (boolean) - Enable debug mode (default: false)

#### Methods

**mount(component)**
- Mount root component
- `component` - Root component to mount

**start()**
- Start application and enter event loop

**stop()**
- Stop application and restore terminal

**onKeyPress(callback)**
- Register global key press listener
- `callback(event)` - Function to call on key press

**getTerminal()**
- Get terminal instance

#### KeyPressEvent

```javascript
{
  key: string,     // Key pressed (e.g., 'Enter', 'a')
  ctrl: boolean,   // Ctrl key pressed
  alt: boolean,    // Alt key pressed
  shift: boolean   // Shift key pressed
}
```

### Component

All components extend from `Component` base class.

#### Methods

**addChild(component)**
- Add child component

**removeChild(component)**
- Remove child component

**getChildren()**
- Get array of child components

**setPosition(position)**
- Set component position
- `position: { x, y }`

**getPosition()**
- Get component position

**setSize(size)**
- Set component size
- `size: { width, height }`

**getSize()**
- Get component size

**focus()**
- Give focus to component

**blur()**
- Remove focus from component

**isFocused()**
- Check if component has focus

**updateProps(props)**
- Update component properties
- `props: Partial<Props>`

**getProps()**
- Get component properties

---

## Keyboard Shortcuts

### Global Shortcuts

| Key | Action |
|-----|---------|
| `Tab` | Navigate between interactive components |
| `q` | Exit application |
| `Ctrl+C` | Exit application |

### List Navigation

| Key | Action |
|-----|---------|
| `Arrow Up` | Navigate to previous item |
| `Arrow Down` | Navigate to next item |
| `Enter` | Select item |
| `Home` | Jump to first item |
| `End` | Jump to last item |

### Input Editing

| Key | Action |
|-----|---------|
| `Arrow Left` | Move cursor left |
| `Arrow Right` | Move cursor right |
| `Backspace` | Delete character left of cursor |
| `Delete` | Delete character right of cursor |
| `Enter` | Submit input |

### Button Interaction

| Key | Action |
|-----|---------|
| `Enter` | Click button |
| `Space` | Click button |

---

## Troubleshooting

### "ugtui requires an interactive terminal"

**Cause:** Running in non-TTY environment

**Solutions:**
1. Run in an interactive terminal (Terminal.app, iTerm2)
2. Don't pipe output (`cat app.js | node` won't work)
3. Don't redirect output (`node app.js > output.txt` won't work)

### Nothing displays on screen

**Cause:** Component not mounted or visible

**Solutions:**
1. Make sure you call `app.mount(component)` before `app.start()`
2. Check if component has `visible: true`
3. Ensure component has size (not 0x0)

### Components overlap or misaligned

**Cause:** Layout not configured properly

**Solutions:**
1. Use FlexLayout instead of manual positioning
2. Set proper `gap` and `padding` values
3. Use `align` and `justify` options in FlexLayout

### Text is cut off

**Cause:** Text too wide for container

**Solutions:**
1. Enable wrapping: `wrap: true`
2. Increase component width
3. Use shorter text

### Can't navigate with Tab

**Cause:** No interactive components or focused component doesn't support navigation

**Solutions:**
1. Ensure you have interactive components (Button, Input, List)
2. Check if component has focus
3. Try clicking component first (mouse support coming soon)

### Colors not showing

**Cause:** Terminal doesn't support colors

**Solutions:**
1. Verify terminal supports ANSI colors
2. Try different terminal
3. Check if terminal is in color mode

### Input not accepting text

**Cause:** Input not focused or disabled

**Solutions:**
1. Call `input.focus()` to give it focus
2. Check `disabled: false` in props
3. Navigate to input using Tab

---

## Best Practices

### 1. Use FlexLayout for Structuring

Instead of manual positioning, use FlexLayout:

```javascript
// ✅ Good
const layout = new FlexLayout({
  direction: 'column',
  gap: 1
});
layout.addChild(component);

// ❌ Bad
component.setPosition({ x: 10, y: 20 });
```

### 2. Style Components Declaratively

Use style objects instead of modifying raw output:

```javascript
// ✅ Good
new Text({
  content: 'Hello',
  style: { fg: 'green', styles: ['bold'] }
});

// ❌ Bad
// Manually applying ANSI codes
```

### 3. Update Props Instead of Recreating

Update component props instead of creating new components:

```javascript
// ✅ Good
text.updateProps({ content: 'Updated' });

// ❌ Bad
box.removeChild(text);
text = new Text({ content: 'Updated' });
box.addChild(text);
```

### 4. Use Consistent Padding

Apply consistent padding throughout your app:

```javascript
const COMMON_PADDING = 1;

const box = new Box({ padding: COMMON_PADDING });
const input = new Input({ padding: COMMON_PADDING });
```

### 5. Handle User Input Gracefully

Always validate and handle user input:

```javascript
const input = new Input({
  onSubmit: (value) => {
    if (value.trim()) {
      // Valid input
    } else {
      // Invalid input
      console.log('Please enter a value');
    }
  }
});
```

### 6. Clean Up on Exit

Always stop the app gracefully:

```javascript
app.onKeyPress((event) => {
  if (event.key === 'q') {
    // Save state, close connections, etc.
    app.stop();
  }
});
```

---

## TypeScript Support

ugtui includes full TypeScript definitions.

```typescript
import { App, Box, Text, Button } from 'ugtui';

const app: App = new App();
const box: Box = new Box({ border: true });
const text: Text = new Text({ content: 'Hello' });
const button: Button = new Button({ label: 'Click' });
```

All components have proper type definitions.

---

## Advanced Usage

### Custom Components

Create your own components by extending `Component`:

```javascript
const { Component } = require('ugtui');

class CustomComponent extends Component {
  calculateSize(available) {
    return {
      width: Math.min(available.width, 50),
      height: Math.min(available.height, 10)
    };
  }

  render() {
    const content = 'Custom Content';
    const padding = ' '.repeat(this.props.padding || 0);
    return padding + content + padding;
  }
}
```

### Global Event Handling

Handle global keyboard events:

```javascript
app.onKeyPress((event) => {
  if (event.ctrl && event.key === 'c') {
    app.stop();
  }
  if (event.key === 'r') {
    // Refresh content
  }
});
```

### Dynamic Content

Update components dynamically:

```javascript
const list = new List({ items: [] });

// Add items dynamically
function addItem(item) {
  const items = [...list.getProps().items, item];
  list.updateProps({ items });
}

// Remove items dynamically
function removeItem(index) {
  const items = [...list.getProps().items];
  items.splice(index, 1);
  list.updateProps({ items });
}
```

---

## Support

### Resources

- GitHub: https://github.com/unmesh100/ugtui
- Issues: https://github.com/unmesh100/ugtui/issues
- npm: https://www.npmjs.com/package/ugtui

### Getting Help

1. Check this documentation
2. Look at examples
3. Search existing issues
4. Create a new issue

---

## License

MIT License - see LICENSE file for details.

---

**Made with ❤️ by Unmesh**

---

## Quick Reference Card

```
Installation:        npm install ugtui
Quick Start:         See "Quick Start" section
Components:         Box, Text, Button, Input, List, FlexLayout
Layout:             FlexLayout with direction, justify, align
Colors:             16 colors (8 basic + 8 bright)
Styles:             bold, dim, italic, underline, blink, reverse, hidden
Navigation:         Tab, Arrows, Enter, q (exit)
Interactive:         Button, Input, List
```

---

**Ready to build beautiful terminal UIs?** 🚀
