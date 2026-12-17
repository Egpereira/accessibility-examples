import type { Translations } from '@i18n/translations'

const en = {
  title: 'Navigation Example',
  description: 'Examples of accessible navigation patterns.',
  siteNav: 'Site',
  home: 'Home',
  products: 'Products',
  team: 'Team',
  press: 'Press',
  contact: 'Contact',
  breadcrumb: 'Breadcrumb',
  product: 'Amazing Product',
  welcome: 'Welcome to our amazing product page.'
}

export const navigationStrings: Translations<typeof en> = { en }
