import type { Locale } from './locales'

const en = {
  home: 'Home',
  language: 'Language',
  switchLanguage: 'Switch language',
  behavior: 'Behavior',
  example: 'Example:',
  clicked: 'Clicked',
  theme: { activateDark: 'Activate dark mode', activateLight: 'Activate light mode' },
  howToTest: {
    heading: 'How to test',
    keyboard: 'Keyboard',
    screenReader: 'Screen reader',
    tools: 'Tools'
  },
  wcagCriteria: {
    heading: 'Related WCAG success criteria',
    level: 'Level',
    inEnglish: '(in English)'
  },
  brokenOnPurpose: {
    heading: 'Intentionally inaccessible',
    intro: 'These examples are inaccessible on purpose, to show the barriers they create:'
  },
  footer: { builtBy: 'Built without coffee by' }
}

const ptBr: typeof en = {
  home: 'Início',
  language: 'Idioma',
  switchLanguage: 'Trocar de idioma',
  behavior: 'Comportamento',
  example: 'Exemplo:',
  clicked: 'Clicado',
  theme: { activateDark: 'Ativar modo escuro', activateLight: 'Ativar modo claro' },
  howToTest: {
    heading: 'Como testar',
    keyboard: 'Teclado',
    screenReader: 'Leitor de tela',
    tools: 'Ferramentas'
  },
  wcagCriteria: {
    heading: 'Critérios de sucesso da WCAG relacionados',
    level: 'Nível',
    inEnglish: '(em inglês)'
  },
  brokenOnPurpose: {
    heading: 'Intencionalmente inacessível',
    intro: 'Estes exemplos são inacessíveis de propósito, para mostrar as barreiras que criam:'
  },
  footer: { builtBy: 'Feito sem café por' }
}

/** Strings shared by every page. Unlike page strings, every locale is required. */
export const ui: Record<Locale, typeof en> = { en, 'pt-br': ptBr }
