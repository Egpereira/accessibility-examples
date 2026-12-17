import type { Translations } from '@i18n/translations'
import type { Topic } from '@/examples'

const en = {
  title: 'Accessibility examples',
  description: 'A list of accessibility examples for learning and testing purposes.',
  topics: {
    semanticHtml: 'Semantic HTML',
    hiding: 'Hiding content',
    names: 'Accessible names',
    testing: 'Accessibility testing',
    talks: 'Talks'
  } satisfies Record<Topic, string>,
  brokenOnPurpose: 'includes intentionally inaccessible examples'
}

const ptBr: typeof en = {
  title: 'Exemplos de acessibilidade',
  description: 'Uma lista de exemplos de acessibilidade para fins de aprendizado e testes.',
  topics: {
    semanticHtml: 'HTML semântico',
    hiding: 'Esconder conteúdo',
    names: 'Nomes acessíveis',
    testing: 'Testes de acessibilidade',
    talks: 'Palestras'
  },
  brokenOnPurpose: 'inclui exemplos intencionalmente inacessíveis'
}

export const indexStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
