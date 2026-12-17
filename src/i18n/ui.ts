import type { Locale } from './locales'

const en = {
  home: 'Home',
  language: 'Language',
  switchLanguage: 'Switch language',
  behavior: 'Behavior',
  example: 'Example:',
  clicked: 'Clicked',
  theme: { activateDark: 'Activate dark mode', activateLight: 'Activate light mode' }
}

const ptBr: typeof en = {
  home: 'Início',
  language: 'Idioma',
  switchLanguage: 'Trocar de idioma',
  behavior: 'Comportamento',
  example: 'Exemplo:',
  clicked: 'Clicado',
  theme: { activateDark: 'Ativar modo escuro', activateLight: 'Ativar modo claro' }
}

/** Strings shared by every page. Unlike page strings, every locale is required. */
export const ui: Record<Locale, typeof en> = { en, 'pt-br': ptBr }
