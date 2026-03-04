export type Color = 
  | 'black' 
  | 'red' 
  | 'green' 
  | 'yellow' 
  | 'blue' 
  | 'magenta' 
  | 'cyan' 
  | 'white'
  | 'brightBlack'
  | 'brightRed'
  | 'brightGreen'
  | 'brightYellow'
  | 'brightBlue'
  | 'brightMagenta'
  | 'brightCyan'
  | 'brightWhite';

export const COLORS: Record<Color, string> = {
  black: '30',
  red: '31',
  green: '32',
  yellow: '33',
  blue: '34',
  magenta: '35',
  cyan: '36',
  white: '37',
  brightBlack: '90',
  brightRed: '91',
  brightGreen: '92',
  brightYellow: '93',
  brightBlue: '94',
  brightMagenta: '95',
  brightCyan: '96',
  brightWhite: '97'
};

export type Style = 'bold' | 'dim' | 'italic' | 'underline' | 'blink' | 'reverse' | 'hidden';

export const STYLES: Record<Style, string> = {
  bold: '1',
  dim: '2',
  italic: '3',
  underline: '4',
  blink: '5',
  reverse: '7',
  hidden: '8'
};

export interface StyleConfig {
  fg?: Color;
  bg?: Color;
  styles?: Style[];
}

export function applyStyle(text: string, config: StyleConfig): string {
  let codes: string[] = [];
  
  if (config.fg) codes.push(COLORS[config.fg]);
  if (config.bg) codes.push('4' + COLORS[config.bg].slice(-1));
  if (config.styles) {
    config.styles.forEach(s => codes.push(STYLES[s]));
  }
  
  if (codes.length === 0) return text;
  
  return `\x1b[${codes.join(';')}m${text}\x1b[0m`;
}

export interface Theme {
  primary: Color;
  secondary: Color;
  success: Color;
  danger: Color;
  warning: Color;
  muted: Color;
  background: Color;
  surface: Color;
  text: Color;
  textSecondary: Color;
}

export const DEFAULT_THEME: Theme = {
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
};
