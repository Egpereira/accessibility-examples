import type { Translations } from '@i18n/translations'

const en = {
  title: 'Accessibility examples',
  description: 'A list of accessibility examples for learning and testing purposes.',
  examples: {
    recipeAccessible: 'Recipe blog example (accessible)',
    recipeInaccessible: 'Recipe blog example (not accessible)',
    links: 'Links',
    semanticHtml: 'Semantic HTML',
    headings: 'Heading levels in reusable components',
    navigation: 'Navigation example',
    hidingTechniques: 'Hiding techniques',
    customCheckbox: 'Custom checkbox',
    accessibleNames: 'Accessible names and descriptions',
    accessibilityTesting: 'Accessibility testing'
  }
}

const ptBr: typeof en = {
  title: 'Exemplos de acessibilidade',
  description: 'Uma lista de exemplos de acessibilidade para fins de aprendizado e testes.',
  examples: {
    recipeAccessible: 'Exemplo de blog de receitas (acessível)',
    recipeInaccessible: 'Exemplo de blog de receitas (não acessível)',
    links: 'Links',
    semanticHtml: 'HTML semântico',
    headings: 'Níveis de título em componentes reutilizáveis',
    navigation: 'Exemplo de navegação',
    hidingTechniques: 'Técnicas para esconder elementos',
    customCheckbox: 'Checkbox personalizado',
    accessibleNames: 'Nomes e descrições acessíveis',
    accessibilityTesting: 'Testes de acessibilidade'
  }
}

export const indexStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
