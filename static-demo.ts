import { Box, Text, Button, FlexLayout } from './src/index';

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

console.log('=== ugtui Render Demo ===\n');
console.log(box.render());
console.log('\n=== End of Demo ===\n');
console.log('This is a static render demo.');
console.log('Run "npm run example" in an interactive terminal for the full experience.');
