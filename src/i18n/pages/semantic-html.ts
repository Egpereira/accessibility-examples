import type { Translations } from '@i18n/translations'

const en = {
  title: 'Semantic HTML examples',
  description: 'This is a page that demonstrates the use of semantic HTML elements.',
  cssImpact: 'CSS impact on semantics',
  defaultList: 'List with default list styles',
  noListStyle: 'List without list style',
  items: ['Item 1', 'Item 2', 'Item 3'],
  displayVisibility: 'Display and visibility',
  regularButton: 'Regular button',
  hiddenAttribute: 'Button with hidden attribute',
  visibilityHidden: 'Button with visibility: hidden',
  displayNone: 'Button with display: none',
  opacityZero: 'Button with opacity: 0',
  srOnly: 'Button with screen reader only hiding technique',
  clickMe: 'Click me',
  howToTest: {
    keyboard:
      'Press <kbd>Tab</kbd> through the display and visibility buttons. Only the regular button, the one with opacity 0 and the screen reader only one get focus, and the last two appear only while they have focus.',
    screenReader:
      'Read both lists. With VoiceOver in Safari, the list without list style can be read as plain text instead of a list of 3 items. Then go through the buttons and compare which ones are announced with which ones you see.',
    tools:
      'Open the accessibility tree in the browser’s developer tools (in Chrome, Elements, then Accessibility) and compare the two lists, and the buttons hidden in each way.'
  }
}

const ptBr: typeof en = {
  title: 'Exemplos de HTML semântico',
  description: 'Esta página demonstra o uso de elementos HTML semânticos.',
  cssImpact: 'Impacto do CSS na semântica',
  defaultList: 'Lista com os estilos de lista padrão',
  noListStyle: 'Lista sem estilo de lista',
  items: ['Item 1', 'Item 2', 'Item 3'],
  displayVisibility: 'Display e visibility',
  regularButton: 'Botão comum',
  hiddenAttribute: 'Botão com o atributo hidden',
  visibilityHidden: 'Botão com visibility: hidden',
  displayNone: 'Botão com display: none',
  opacityZero: 'Botão com opacity: 0',
  srOnly: 'Botão com a técnica de esconder apenas visualmente',
  clickMe: 'Clique em mim',
  howToTest: {
    keyboard:
      'Pressione <kbd>Tab</kbd> pelos botões da seção de display e visibilidade. Só o botão comum, o com opacity 0 e o visível só para leitores de tela recebem o foco, e os dois últimos só aparecem enquanto estão com o foco.',
    screenReader:
      'Leia as duas listas. Com o VoiceOver no Safari, a lista sem estilo de lista pode ser lida como texto comum em vez de uma lista de 3 itens. Depois percorra os botões e compare os que são anunciados com os que você vê.',
    tools:
      'Abra a árvore de acessibilidade nas ferramentas de desenvolvedor do navegador (no Chrome, Elements e depois Accessibility) e compare as duas listas, e os botões escondidos de cada jeito.'
  }
}

export const semanticHtmlStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
