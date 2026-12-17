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

export const semanticHtmlStrings: Translations<typeof en> = { en }
