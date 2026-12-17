import type { Translations } from '@i18n/translations'

const en = {
  title: 'Hiding Techniques',
  description:
    'Examples of different methods to hide content from the user that have different accessibility implications.',
  intro:
    'There are several techniques to hide content from the user that have different accessibility implications. The following examples demonstrate different approaches to hiding content and how they affect accessibility.',
  reference: {
    heading: 'Reference Elements',
    static: 'Static Element',
    button: 'Button Element'
  },
  opacity: {
    heading: 'Opacity: 0',
    static: 'Static Element: Opacity 0',
    button: 'Button Element: Opacity 0'
  },
  clipPath: { heading: 'Clip-path', static: 'Static Element: Clip-path' },
  offScreen: {
    heading: 'Position Off-screen',
    static: 'Static Element: Position Off-screen',
    button: 'Button Element: Position Off-screen'
  },
  visibility: {
    heading: 'Visibility: hidden',
    static: 'Static Element: Visibility hidden',
    button: 'Button Element: Visibility hidden'
  },
  display: {
    heading: 'Display: none',
    static: 'Static Element: Display none',
    button: 'Button Element: Display none'
  },
  visuallyHidden: {
    heading: 'Visually hidden class',
    button: 'Button Element: Visually hidden class',
    visibleText: 'Visible text',
    hiddenText: ' Hidden text'
  },
  hiddenAttribute: {
    heading: 'Hidden attribute',
    static: 'Static Element: Hidden attribute',
    button: 'Button Element: Hidden attribute'
  },
  disabledAttribute: {
    heading: 'Disabled attribute',
    button: 'Button Element: Disabled attribute'
  },
  inertAttribute: {
    heading: 'Inert attribute',
    static: 'Static Element: Inert attribute',
    button: 'Button Element: Inert attribute'
  },
  tabindex: {
    heading: 'Tabindex -1 attribute',
    button: 'Button Element: Tabindex -1 attribute',
    buttonAriaHidden: "Button Element: Tabindex -1 attribute and aria-hidden='true'"
  },
  ariaHidden: {
    heading: 'aria-hidden attribute',
    static: 'Static Element: aria-hidden attribute',
    button: 'Button Element: aria-hidden attribute (Do not use this!)'
  }
}

const ptBr: typeof en = {
  title: 'Técnicas para Esconder Elementos',
  description:
    'Exemplos de diferentes métodos para esconder conteúdo do usuário, cada um com implicações diferentes para a acessibilidade.',
  intro:
    'Existem várias técnicas para esconder conteúdo do usuário, cada uma com implicações diferentes para a acessibilidade. Os exemplos a seguir demonstram diferentes abordagens para esconder conteúdo e como elas afetam a acessibilidade.',
  reference: {
    heading: 'Elementos de referência',
    static: 'Elemento estático',
    button: 'Elemento botão'
  },
  opacity: {
    heading: 'Opacity: 0',
    static: 'Elemento estático: opacity 0',
    button: 'Elemento botão: opacity 0'
  },
  clipPath: { heading: 'clip-path', static: 'Elemento estático: clip-path' },
  offScreen: {
    heading: 'Posicionado fora da tela',
    static: 'Elemento estático: posicionado fora da tela',
    button: 'Elemento botão: posicionado fora da tela'
  },
  visibility: {
    heading: 'Visibility: hidden',
    static: 'Elemento estático: visibility hidden',
    button: 'Elemento botão: visibility hidden'
  },
  display: {
    heading: 'Display: none',
    static: 'Elemento estático: display none',
    button: 'Elemento botão: display none'
  },
  visuallyHidden: {
    heading: 'Classe visually hidden',
    button: 'Elemento botão: classe visually hidden',
    visibleText: 'Texto visível',
    hiddenText: ' Texto escondido'
  },
  hiddenAttribute: {
    heading: 'Atributo hidden',
    static: 'Elemento estático: atributo hidden',
    button: 'Elemento botão: atributo hidden'
  },
  disabledAttribute: {
    heading: 'Atributo disabled',
    button: 'Elemento botão: atributo disabled'
  },
  inertAttribute: {
    heading: 'Atributo inert',
    static: 'Elemento estático: atributo inert',
    button: 'Elemento botão: atributo inert'
  },
  tabindex: {
    heading: 'Atributo tabindex -1',
    button: 'Elemento botão: atributo tabindex -1',
    buttonAriaHidden: "Elemento botão: atributo tabindex -1 e aria-hidden='true'"
  },
  ariaHidden: {
    heading: 'Atributo aria-hidden',
    static: 'Elemento estático: atributo aria-hidden',
    button: 'Elemento botão: atributo aria-hidden (Não faça isso!)'
  }
}

export const hidingTechniquesStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
