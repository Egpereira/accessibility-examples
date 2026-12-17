import type { Translations } from '@i18n/translations'

const en = {
  title: 'Hiding techniques',
  description:
    'Examples of different methods to hide content from the user that have different accessibility implications.',
  intro:
    'There are several techniques to hide content from the user that have different accessibility implications. The following examples demonstrate different approaches to hiding content and how they affect accessibility.',
  reference: {
    heading: 'Reference elements',
    static: 'Static element',
    button: 'Button element'
  },
  opacity: {
    heading: 'opacity: 0',
    static: 'Static element: opacity 0',
    button: 'Button element: opacity 0'
  },
  clipPath: { heading: 'clip-path', static: 'Static element: clip-path' },
  offScreen: {
    heading: 'Position off-screen',
    static: 'Static element: position off-screen',
    button: 'Button element: position off-screen'
  },
  visibility: {
    heading: 'visibility: hidden',
    static: 'Static element: visibility hidden',
    button: 'Button element: visibility hidden'
  },
  display: {
    heading: 'display: none',
    static: 'Static element: display none',
    button: 'Button element: display none'
  },
  visuallyHidden: {
    heading: 'visually-hidden class',
    button: 'Button element: visually-hidden class',
    visibleText: 'Visible text',
    hiddenText: ' Hidden text'
  },
  hiddenAttribute: {
    heading: 'hidden attribute',
    static: 'Static element: hidden attribute',
    button: 'Button element: hidden attribute'
  },
  disabledAttribute: {
    heading: 'disabled attribute',
    button: 'Button element: disabled attribute'
  },
  inertAttribute: {
    heading: 'inert attribute',
    static: 'Static element: inert attribute',
    button: 'Button element: inert attribute'
  },
  tabindex: {
    heading: 'tabindex -1 attribute',
    button: 'Button element: tabindex -1 attribute',
    buttonAriaHidden: "Button element: tabindex -1 attribute and aria-hidden='true'"
  },
  ariaHidden: {
    heading: 'aria-hidden attribute',
    static: 'Static element: aria-hidden attribute',
    button: 'Button element: aria-hidden attribute (do not use this!)'
  }
}

const ptBr: typeof en = {
  title: 'Técnicas para esconder elementos',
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
    heading: 'opacity: 0',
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
    heading: 'visibility: hidden',
    static: 'Elemento estático: visibility hidden',
    button: 'Elemento botão: visibility hidden'
  },
  display: {
    heading: 'display: none',
    static: 'Elemento estático: display none',
    button: 'Elemento botão: display none'
  },
  visuallyHidden: {
    heading: 'Classe visually-hidden',
    button: 'Elemento botão: classe visually-hidden',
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
    button: 'Elemento botão: atributo aria-hidden (não faça isso!)'
  }
}

export const hidingTechniquesStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
