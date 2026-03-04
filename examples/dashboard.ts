import { App, Box, Text, Button, Input, List, FlexLayout, applyStyle, DEFAULT_THEME } from '../src/index';

function createDashboardApp() {
  const app = new App({ fps: 60 });

  const welcomeText = new Text({
    content: '👋 Welcome to Dashboard',
    style: { fg: DEFAULT_THEME.primary, styles: ['bold'] },
    padding: 1
  });

  const stats = [
    '📊 Total Users: 1,234',
    '💰 Revenue: $45,678',
    '📈 Growth: +23.5%',
    '⏱️ Uptime: 99.9%'
  ];

  const statsBox = new Box({
    border: true,
    borderStyle: 'single',
    title: ' Statistics ',
    style: { fg: DEFAULT_THEME.success },
    padding: 1
  });

  stats.forEach(stat => {
    statsBox.addChild(new Text({
      content: stat,
      padding: 0
    }));
  });

  const menuItems = [
    '🏠 Dashboard',
    '📁 Files',
    '📝 Editor',
    '⚙️ Settings',
    '🔍 Search',
    '❓ Help'
  ];

  const menuList = new List({
    items: menuItems,
    padding: 1,
    width: 20,
    onSelect: (index: number, item: string) => {
      statusText.updateProps({ content: `Navigated to: ${item}` });
    }
  });

  const quickActions = new FlexLayout({
    direction: 'column',
    gap: 1,
    padding: 1
  });

  const actionButtons = [
    { label: '📤 Export', action: () => statusText.updateProps({ content: 'Exporting data...' }) },
    { label: '📥 Import', action: () => statusText.updateProps({ content: 'Importing data...' }) },
    { label: '🔄 Refresh', action: () => statusText.updateProps({ content: 'Refreshing...' }) }
  ];

  actionButtons.forEach(({ label, action }) => {
    const button = new Button({
      label,
      padding: 0,
      onPress: action
    });
    quickActions.addChild(button);
  });

  const actionsBox = new Box({
    border: true,
    borderStyle: 'rounded',
    title: ' Quick Actions ',
    style: { fg: DEFAULT_THEME.warning },
    padding: 0
  });

  actionsBox.addChild(quickActions);

  const searchInput = new Input({
    placeholder: 'Search...',
    padding: 0,
    width: 30,
    onChange: (value: string) => {
      statusText.updateProps({ content: `Searching: ${value}` });
    }
  });

  const recentItems = [
    'Document1.txt',
    'Project Overview.pdf',
    'Meeting Notes.docx',
    'Budget 2024.xlsx'
  ];

  const recentList = new List({
    items: recentItems,
    padding: 1,
    maxHeight: 6,
    onSelect: (index: number, item: string) => {
      statusText.updateProps({ content: `Opened: ${item}` });
    }
  });

  const recentBox = new Box({
    border: true,
    borderStyle: 'single',
    title: ' Recent Files ',
    style: { fg: DEFAULT_THEME.secondary },
    padding: 0
  });

  recentBox.addChild(recentList);

  const statusText = new Text({
    content: 'Ready',
    style: { fg: DEFAULT_THEME.textSecondary },
    padding: 1
  });

  const sidebar = new FlexLayout({
    direction: 'column',
    gap: 1,
    padding: 1
  });

  sidebar.addChild(menuList);
  sidebar.addChild(actionsBox);

  const mainContent = new FlexLayout({
    direction: 'column',
    gap: 1,
    padding: 1
  });

  mainContent.addChild(welcomeText);

  const topRow = new FlexLayout({
    direction: 'row',
    gap: 2,
    padding: 0
  });

  topRow.addChild(statsBox);
  topRow.addChild(recentBox);
  mainContent.addChild(topRow);

  mainContent.addChild(searchInput);
  mainContent.addChild(statusText);

  const container = new FlexLayout({
    direction: 'row',
    gap: 1,
    padding: 1
  });

  container.addChild(sidebar);
  container.addChild(mainContent);

  const rootBox = new Box({
    border: true,
    borderStyle: 'double',
    title: ' ugtui Dashboard ',
    style: { fg: DEFAULT_THEME.primary }
  });

  rootBox.addChild(container);

  app.mount(rootBox);

  console.log('Starting dashboard demo...');
  console.log('Press q or Ctrl+C to exit');
  app.start();
}

createDashboardApp();
