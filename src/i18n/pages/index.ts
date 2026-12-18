import type { Translations } from '@i18n/translations'
import type { Topic } from '@/examples'

const en = {
  title: 'Accessibility examples',
  description:
    'Working examples of accessible and inaccessible web patterns, to learn and teach web accessibility.',
  intro:
    'Working examples of web patterns, accessible and not, made for accessibility mentorships and open to anyone learning or teaching web accessibility.',
  brokenNote:
    'Some examples are inaccessible on purpose, to show a barrier and how to find it. In the list below, their pages say “includes intentionally inaccessible examples”, and each of those pages starts with an “Intentionally inaccessible” box naming the sections not to copy.',
  explore: {
    heading: 'How to explore',
    intro: 'Try each example the way people use the web:',
    ways: [
      'Use only the keyboard: <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> to move, <kbd>Enter</kbd> and <kbd>Space</kbd> to act.',
      'Listen to it with a screen reader, such as VoiceOver on a Mac or iPhone, NVDA on Windows, or TalkBack on Android.',
      'Zoom the page to 200% and 400%, and check that nothing is cut off or needs scrolling sideways.'
    ],
    howToTest: 'Each page ends with steps for testing what it shows.'
  },
  source: {
    text: 'To reuse the examples or suggest a new one, see',
    link: 'the project on GitHub'
  },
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
  description:
    'Exemplos funcionais de padrões web acessíveis e inacessíveis, para aprender e ensinar acessibilidade na web.',
  intro:
    'Exemplos funcionais de padrões web, acessíveis ou não, criados para mentorias de acessibilidade e abertos a quem aprende ou ensina acessibilidade na web.',
  brokenNote:
    'Alguns exemplos são inacessíveis de propósito, para mostrar uma barreira e como encontrá-la. Na lista abaixo, as páginas deles dizem “inclui exemplos intencionalmente inacessíveis”, e cada uma delas começa com uma caixa “Intencionalmente inacessível” que aponta as seções que não devem ser copiadas.',
  explore: {
    heading: 'Como explorar',
    intro: 'Experimente cada exemplo do jeito que as pessoas usam a web:',
    ways: [
      'Use só o teclado: <kbd>Tab</kbd> e <kbd>Shift</kbd>+<kbd>Tab</kbd> para se mover, <kbd>Enter</kbd> e <kbd>Espaço</kbd> para agir.',
      'Ouça com um leitor de tela, como o VoiceOver no Mac ou iPhone, o NVDA no Windows ou o TalkBack no Android.',
      'Amplie a página para 200% e 400%, e confira se nada fica cortado ou exige rolagem para os lados.'
    ],
    howToTest: 'Cada página termina com passos para testar o que ela mostra.'
  },
  source: {
    text: 'Para reutilizar os exemplos ou sugerir um novo, veja',
    link: 'o projeto no GitHub'
  },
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
