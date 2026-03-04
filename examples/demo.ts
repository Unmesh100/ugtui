import { App, Box, Text, Button, Input, List, FlexLayout, DEFAULT_THEME } from '../src/index';

function createDemoApp() {
  const app = new App({ fps: 60 });

  const searchInput = new Input({
    value: '',
    placeholder: 'Search...',
    padding: 1,
    width: 50,
    onChange: (value: string) => {
      console.log('Search:', value);
    }
  });

  const menuItems = [
    '📁 File Explorer',
    '📝 Text Editor',
    '🖼️ Image Viewer',
    '📊 Dashboard',
    '⚙️ Settings',
    '🔍 Search',
    '📅 Calendar',
    '🎵 Music Player',
    '📈 Analytics',
    '💬 Chat'
  ];

  const menuList = new List({
    items: menuItems,
    padding: 1,
    width: 30,
    maxHeight: 10,
    onSelect: (index: number, item: string) => {
      console.log('Selected:', item);
      statusText.updateProps({ content: `Selected: ${item}` });
    }
  });

  const statusText = new Text({
    content: 'Welcome to ugtui!',
    style: { fg: DEFAULT_THEME.textSecondary },
    padding: 1
  });

  const primaryButton = new Button({
    label: 'Click Me!',
    padding: 1,
    onPress: () => {
      statusText.updateProps({ content: 'Button clicked!' });
    }
  });

  const secondaryButton = new Button({
    label: 'Exit',
    padding: 1,
    onPress: () => {
      app.stop();
    }
  });

  const buttonContainer = new FlexLayout({
    direction: 'row',
    justify: 'center',
    gap: 2,
    padding: 1
  });

  buttonContainer.addChild(primaryButton);
  buttonContainer.addChild(secondaryButton);

  const mainContent = new FlexLayout({
    direction: 'column',
    gap: 1,
    padding: 2
  });

  mainContent.addChild(searchInput);
  mainContent.addChild(menuList);
  mainContent.addChild(buttonContainer);
  mainContent.addChild(statusText);

  const rootBox = new Box({
    border: true,
    borderStyle: 'rounded',
    title: ' ugtui Demo Application ',
    style: { fg: DEFAULT_THEME.primary }
  });

  rootBox.addChild(mainContent);

  app.mount(rootBox);

  console.log('Starting ugtui demo...');
  console.log('Press q or Ctrl+C to exit');
  console.log('Use Tab or Arrow keys to navigate');
  console.log('Press Enter to select');

  app.start();
}

createDemoApp();
