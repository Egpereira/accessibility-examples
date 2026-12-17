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
  },
  howToTest: {
    keyboard:
      'Press <kbd>Tab</kbd> through the page and watch where focus goes. It lands on buttons you can’t see, such as the one with opacity 0, and skips the ones hidden with visibility, display, the hidden, disabled and inert attributes, and tabindex -1.',
    screenReader:
      'Read the page and compare what is announced with what you see. In the ARIA section, the button with aria-hidden is reached with <kbd>Tab</kbd>, but the screen reader says nothing useful about it.',
    tools:
      'axe DevTools and Lighthouse report the focusable button with aria-hidden. The Tab stops tool in Accessibility Insights for Web draws the focus order, including stops you can’t see.'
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
  },
  howToTest: {
    keyboard:
      'Pressione <kbd>Tab</kbd> pela página e observe para onde o foco vai. Ele para em botões que você não vê, como o com opacity 0, e pula os escondidos com visibility, display, os atributos hidden, disabled e inert, e tabindex -1.',
    screenReader:
      'Leia a página e compare o que é anunciado com o que você vê. Na seção de ARIA, o botão com aria-hidden é alcançado com <kbd>Tab</kbd>, mas o leitor de tela não diz nada útil sobre ele.',
    tools:
      'O axe DevTools e o Lighthouse apontam o botão focável com aria-hidden. A ferramenta Tab stops do Accessibility Insights for Web desenha a ordem do foco, incluindo paradas que você não vê.'
  }
}

export const hidingTechniquesStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
