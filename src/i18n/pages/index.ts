import type { Translations } from '@i18n/translations'

const en = {
  title: 'Accessibility Examples',
  description: 'A list of accessibility examples for learning and testing purposes.',
  examples: {
    recipeAccessible: 'Recipe blog example (accessible)',
    recipeInaccessible: 'Recipe blog example (not accessible)',
    links: 'Links',
    semanticHtml: 'Semantic HTML',
    headings: 'Heading Levels in Reusable Components',
    navigation: 'Navigation Example',
    hidingTechniques: 'Hiding Techniques',
    customCheckbox: 'Custom Checkbox',
    accessibleNames: 'Accessible Names and Descriptions',
    accessibilityTesting: 'Accessibility Testing'
  }
}

const ptBr: typeof en = {
  title: 'Exemplos de Acessibilidade',
  description: 'Uma lista de exemplos de acessibilidade para fins de aprendizado e testes.',
  examples: {
    recipeAccessible: 'Exemplo de blog de receitas (acessível)',
    recipeInaccessible: 'Exemplo de blog de receitas (não acessível)',
    links: 'Links',
    semanticHtml: 'HTML Semântico',
    headings: 'Níveis de Título em Componentes Reutilizáveis',
    navigation: 'Exemplo de Navegação',
    hidingTechniques: 'Técnicas para Esconder Elementos',
    customCheckbox: 'Checkbox Personalizado',
    accessibleNames: 'Nomes e Descrições Acessíveis',
    accessibilityTesting: 'Testes de Acessibilidade'
  }
}

export const indexStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
