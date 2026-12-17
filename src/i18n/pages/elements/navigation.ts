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
  welcome: 'Welcome to our amazing product page.',
  howToTest: {
    keyboard:
      'Press <kbd>Tab</kbd> through the site navigation and the breadcrumb. Every link is reached except the breadcrumb’s last item, the page you are on, which isn’t a link.',
    screenReader:
      'Open the list of landmarks (<kbd>VO</kbd>+<kbd>U</kbd> in VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> in NVDA): there are two navigation landmarks, named “Site” and “Breadcrumb”. On the Products link in the site navigation, listen for “current page”.',
    tools:
      'The Landmarks visual helper in Accessibility Insights for Web outlines each landmark on the page with its name, and axe DevTools checks that landmarks of the same kind have different names.'
  }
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
  welcome: 'Boas-vindas à página do nosso produto incrível.',
  howToTest: {
    keyboard:
      'Pressione <kbd>Tab</kbd> pela navegação do site e pelo breadcrumb. Todos os links são alcançados, menos o último item do breadcrumb, a página atual, que não é um link.',
    screenReader:
      'Abra a lista de landmarks (<kbd>VO</kbd>+<kbd>U</kbd> no VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> no NVDA): há duas landmarks de navegação, chamadas “Site” e “Trilha de navegação”. No link Produtos da navegação do site, ouça o anúncio de “página atual”.',
    tools:
      'O auxiliar visual Landmarks do Accessibility Insights for Web destaca cada landmark na página com o seu nome, e o axe DevTools confere se landmarks do mesmo tipo têm nomes diferentes.'
  }
}

export const navigationStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
