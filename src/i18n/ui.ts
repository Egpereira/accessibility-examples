import type { Locale } from './locales'

const en = {
  home: 'Home',
  switchLanguage: 'Switch language',
  behavior: 'Behavior',
  example: 'Example:',
  clicked: 'Clicked'
}

const ptBr: typeof en = {
  home: 'Início',
  switchLanguage: 'Trocar de idioma',
  behavior: 'Comportamento',
  example: 'Exemplo:',
  clicked: 'Clicado'
}

/** Strings shared by every page. Unlike page strings, every locale is required. */
export const ui: Record<Locale, typeof en> = { en, 'pt-br': ptBr }
