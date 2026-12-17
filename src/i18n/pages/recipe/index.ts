import type { Translations } from '@i18n/translations'

// The brief from the talk "Porque Acessibilidade na Web Pode Ser Difícil". The results stay
// labeled A and B so that an audience compares them before knowing which one is broken.
const en = {
  title: 'Why web accessibility can be hard',
  description: 'Two people built a recipe page from the same brief. Compare their results.',
  brief: 'Two people were asked to build a recipe page with:',
  requirements: [
    'A header',
    "The recipe's title",
    'An image of the finished recipe',
    'A way to rate it from 1 to 5 stars',
    'A list of ingredients',
    'A list of steps'
  ],
  results: 'They came up with these results:',
  resultA: 'Result A',
  resultB: 'Result B',
  reveal: 'Reveal the difference'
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
  reveal: 'Revelar a diferença'
}

export const recipeStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
