import { App, Box, Text, Button, Input, FlexLayout, applyStyle, DEFAULT_THEME } from '../src/index';

function createFormApp() {
  const app = new App({ fps: 60 });

  const nameInput = new Input({
    placeholder: 'Enter your name',
    padding: 1,
    width: 40
  });

  const emailInput = new Input({
    placeholder: 'Enter your email',
    padding: 1,
    width: 40
  });

  const passwordInput = new Input({
    placeholder: 'Enter your password',
    password: true,
    padding: 1,
    width: 40
  });

  const submitButton = new Button({
    label: 'Submit',
    padding: 1,
    onPress: () => {
      statusText.updateProps({
        content: `Form submitted! Name: ${nameInput.getValue()}, Email: ${emailInput.getValue()}`
      });
    }
  });

  const clearButton = new Button({
    label: 'Clear',
    padding: 1,
    onPress: () => {
      nameInput.setValue('');
      emailInput.setValue('');
      passwordInput.setValue('');
      statusText.updateProps({ content: 'Form cleared' });
    }
  });

  const statusText = new Text({
    content: 'Fill out the form below',
    style: { fg: DEFAULT_THEME.success },
    padding: 1
  });

  const buttonContainer = new FlexLayout({
    direction: 'row',
    justify: 'center',
    gap: 2,
    padding: 1
  });

  buttonContainer.addChild(submitButton);
  buttonContainer.addChild(clearButton);

  const formContainer = new FlexLayout({
    direction: 'column',
    gap: 1,
    padding: 2
  });

  formContainer.addChild(new Text({
    content: 'Registration Form',
    style: { fg: DEFAULT_THEME.primary, styles: ['bold'] },
    padding: 1
  }));

  formContainer.addChild(nameInput);
  formContainer.addChild(emailInput);
  formContainer.addChild(passwordInput);
  formContainer.addChild(buttonContainer);
  formContainer.addChild(statusText);

  const formBox = new Box({
    border: true,
    borderStyle: 'double',
    title: ' User Registration ',
    style: { fg: DEFAULT_THEME.secondary }
  });

  formBox.addChild(formContainer);

  const infoBox = new Box({
    border: true,
    borderStyle: 'single',
    title: ' Instructions ',
    style: { fg: DEFAULT_THEME.warning },
    width: 30
  });

  infoBox.addChild(new Text({
    content: '• Tab to navigate fields\n• Enter to submit form\n• Escape to exit',
    wrap: true,
    padding: 1
  }));

  const mainLayout = new FlexLayout({
    direction: 'row',
    gap: 2,
    padding: 1,
    justify: 'center'
  });

  mainLayout.addChild(infoBox);
  mainLayout.addChild(formBox);

  const rootBox = new Box({
    border: true,
    borderStyle: 'rounded',
    title: ' ugtui Form Example ',
    style: { fg: DEFAULT_THEME.primary }
  });

  rootBox.addChild(mainLayout);

  app.mount(rootBox);

  console.log('Starting form demo...');
  app.start();
}

createFormApp();
