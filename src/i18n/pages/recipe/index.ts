import type { Translations } from '@i18n/translations'

// The brief from the talk "Porque Acessibilidade na Web Pode Ser Difícil". The results stay
// labeled A and B so that an audience compares them before knowing which one is broken.
const en = {
  title: 'Why web accessibility can be hard',
  description: 'Two people built a recipe page from the same brief. Compare their results.',
  brief: 'Two people were asked to build a recipe page with:',
  requirements: [
    'A header',
    'The recipe’s title',
    'An image of the finished recipe',
    'A way to rate it from 1 to 5 stars',
    'A list of ingredients',
    'A list of steps'
  ],
  results: 'They came up with these results:',
  resultA: 'Result A',
  resultB: 'Result B',
  reveal: 'Reveal the difference',
  howToTest: {
    keyboard:
      'In each result, press <kbd>Tab</kbd> to the star rating and choose a rating with the arrow keys. Result B’s stars can’t be reached.',
    screenReader:
      'Open the lists of headings and landmarks in each result (<kbd>VO</kbd>+<kbd>U</kbd> in VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> in NVDA). Result A has a heading for the title and each section, a named group of 5 rating options, and lists that say how many items they have. Result B is read as one block of text, and its image as “image”.',
    tools:
      'Run Lighthouse’s accessibility audit on both results: both score 100. axe DevTools only notices that Result B has no h1.'
  },
  revealText: {
    score:
      'Both results score 100 in Lighthouse’s accessibility audit, but only Result A is accessible. Result B looks the same, yet:',
    problems: [
      'Its title and section names are styled text, not headings, so screen reader users can’t jump between sections or learn how the page is organized.',
      'Its ingredients and steps look like lists but aren’t, so nobody hears how many there are.',
      'The image’s alternative text is “image”, which says nothing about the cookies.',
      'The star rating only works with a mouse: the keyboard can’t reach the stars, and screen readers don’t know they’re there.'
    ],
    lesson:
      'Automated tools find only some barriers. Test with a keyboard and a screen reader to find the rest.'
  }
}

const ptBr: typeof en = {
  title: 'Porque acessibilidade na web pode ser difícil',
  description:
    'Duas pessoas criaram uma página de receita a partir dos mesmos requisitos. Compare os resultados.',
  brief: 'Duas pessoas receberam a tarefa de criar uma página de receitas que contenha:',
  requirements: [
    'Um cabeçalho',
    'O título da receita',
    'Uma imagem para ilustrar o resultado da receita',
    'Uma opção de dar uma nota de 1 a 5 estrelas',
    'Lista de ingredientes',
    'Lista de passos'
  ],
  results: 'E chegaram nos seguintes resultados:',
  resultA: 'Resultado A',
  resultB: 'Resultado B',
  reveal: 'Revelar a diferença',
  howToTest: {
    keyboard:
      'Em cada resultado, pressione <kbd>Tab</kbd> até a avaliação por estrelas e escolha uma nota com as setas. As estrelas do Resultado B não podem ser alcançadas.',
    screenReader:
      'Abra as listas de títulos e landmarks de cada resultado (<kbd>VO</kbd>+<kbd>U</kbd> no VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> no NVDA). O Resultado A tem um título para a receita e para cada seção, um grupo nomeado com 5 opções de nota e listas que dizem quantos itens têm. O Resultado B é lido como um único bloco de texto, e a imagem como “imagem”.',
    tools:
      'Rode a auditoria de acessibilidade do Lighthouse nos dois resultados: os dois tiram 100. O axe DevTools só percebe que o Resultado B não tem h1.'
  },
  revealText: {
    score:
      'Os dois resultados tiram 100 na auditoria de acessibilidade do Lighthouse, mas só o Resultado A é acessível. O Resultado B parece igual, porém:',
    problems: [
      'O título e os nomes das seções são texto estilizado, não títulos, então quem usa leitor de tela não consegue pular entre as seções nem entender como a página é organizada.',
      'Os ingredientes e os passos parecem listas, mas não são, então ninguém ouve quantos itens há.',
      'O texto alternativo da imagem é “imagem”, que não diz nada sobre os cookies.',
      'A avaliação por estrelas só funciona com mouse: o teclado não alcança as estrelas, e os leitores de tela não sabem que elas existem.'
    ],
    lesson:
      'Ferramentas automáticas encontram só parte das barreiras. Teste com teclado e leitor de tela para encontrar o resto.'
  }
}

export const recipeStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
