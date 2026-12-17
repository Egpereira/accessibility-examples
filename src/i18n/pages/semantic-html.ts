import type { Translations } from '@i18n/translations'

const en = {
  title: 'Semantic HTML Examples',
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
  clickMe: 'Click me'
}

const ptBr: typeof en = {
  title: 'Exemplos de HTML Semântico',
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
  clickMe: 'Clique em mim'
}

export const semanticHtmlStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
