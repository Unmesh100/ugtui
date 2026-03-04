import { Box, Text, Button, FlexLayout } from '../src/index';

function renderDemo() {
  console.log('=== ugtui Render Demo ===\n');

  const title = new Text({
    content: 'Hello from ugtui!',
    style: { fg: 'green', styles: ['bold'] },
    padding: 1
  });

  const button = new Button({
    label: 'Click Me!',
    padding: 1,
    onPress: () => console.log('Button clicked!')
  });

  const status = new Text({
    content: 'This is a rendered demo',
    style: { fg: 'white', styles: ['dim'] },
    padding: 1
  });

  const content = new FlexLayout({
    direction: 'column',
    gap: 1,
    padding: 1
  });

  content.addChild(title);
  content.addChild(button);
  content.addChild(status);

  const box = new Box({
    border: true,
    borderStyle: 'rounded',
    title: ' ugtui Demo ',
    style: { fg: 'blue' }
  });

  box.addChild(content);

  box.calculateSize({ width: 50, height: 15 });
  
  const rendered = box.render();
  
  console.log(rendered);
  console.log('\n=== End of Demo ===\n');
  console.log('To run the interactive app:');
  console.log('  npm run example');
  console.log('\nThis requires an interactive terminal.');
}

renderDemo();
