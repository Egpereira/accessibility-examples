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

const ptBr: typeof en = {
  title: 'Exemplo de Navegação',
  description: 'Exemplos de padrões de navegação acessíveis.',
  siteNav: 'Site',
  home: 'Início',
  products: 'Produtos',
  team: 'Equipe',
  press: 'Imprensa',
  contact: 'Contato',
  breadcrumb: 'Trilha de navegação',
  product: 'Produto Incrível',
  welcome: 'Boas-vindas à página do nosso produto incrível.'
}

export const navigationStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
