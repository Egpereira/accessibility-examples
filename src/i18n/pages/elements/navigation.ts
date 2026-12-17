import type { Translations } from '@i18n/translations'

const en = {
  title: 'Navigation example',
  description: 'Examples of accessible navigation patterns.',
  siteNav: 'Site',
  home: 'Home',
  products: 'Products',
  team: 'Team',
  press: 'Press',
  contact: 'Contact',
  breadcrumb: 'Breadcrumb',
  product: 'Amazing product',
  welcome: 'Welcome to our amazing product page.'
}

const ptBr: typeof en = {
  title: 'Exemplo de navegação',
  description: 'Exemplos de padrões de navegação acessíveis.',
  siteNav: 'Site',
  home: 'Início',
  products: 'Produtos',
  team: 'Equipe',
  press: 'Imprensa',
  contact: 'Contato',
  breadcrumb: 'Trilha de navegação',
  product: 'Produto incrível',
  welcome: 'Boas-vindas à página do nosso produto incrível.'
}

export const navigationStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
