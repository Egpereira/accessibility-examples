import type { Translations } from '@i18n/translations'

const en = {
  accessible: {
    title: 'Recipe blog example',
    description: 'An example page designed to demonstrate recommended accessibility practices.'
  },
  inaccessible: {
    title: 'Recipe Blog Example',
    description:
      'An example page designed to demonstrate practices that are not recommended in terms of accessibility.'
  },
  heading: 'Delicious Chocolate Chip Cookies',
  imageAlt:
    'Freshly baked chocolate chip cookies on a wire cooling rack. In the center, a broken cookie reveals a gooey, melted chocolate interior. Several whole cookies surround it, showcasing golden-brown edges and chocolate chips scattered throughout.',
  /** The inaccessible page's alt text, which says nothing about the image on purpose. */
  vagueImageAlt: 'image',
  rateRecipe: 'Rate this recipe',
  ingredientsHeading: 'Ingredients',
  ingredients: [
    '2 1/4 cups (280g) all-purpose flour',
    '1 tsp baking soda',
    '1 tsp salt',
    '1 cup (230g) unsalted butter, softened',
    '3/4 cup (150g) granulated sugar',
    '3/4 cup (165g) packed brown sugar',
    '2 large eggs',
    '2 tsp vanilla extract',
    '2 cups (340g) semi-sweet chocolate chips'
  ],
  instructionsHeading: 'Instructions',
  instructions: [
    'Preheat the oven to 375°F (190°C). Line baking sheets with parchment paper.',
    'In a bowl, whisk together flour, baking soda, and salt.',
    'In a large bowl, cream together butter, granulated sugar, and brown sugar until light and fluffy.',
    'Beat in eggs one at a time, then stir in vanilla.',
    'Gradually mix in the dry ingredients until just blended.',
    'Stir in chocolate chips.',
    'Drop rounded tablespoons of dough onto the prepared baking sheets.',
    'Bake for 9 to 11 minutes or until golden brown.',
    'Let cool on baking sheets for 5 minutes before transferring to a wire rack.'
  ]
}

const ptBr: typeof en = {
  accessible: {
    title: 'Exemplo de blog de receitas',
    description:
      'Uma página de exemplo destinada a demonstrar práticas recomendadas de acessibilidade.'
  },
  inaccessible: {
    title: 'Exemplo de blog de receitas',
    description:
      'Uma página de exemplo destinada a demonstrar práticas não recomendadas em termos de acessibilidade.'
  },
  heading: 'Deliciosos Cookies com Gotas de Chocolate',
  imageAlt:
    'Cookies com gotas de chocolate recém-assados em uma grade de resfriamento. No centro, um cookie quebrado revela um interior de chocolate derretido e cremoso. Vários cookies inteiros o cercam, exibindo bordas marrom-douradas e lascas de chocolate espalhadas.',
  vagueImageAlt: 'imagem',
  rateRecipe: 'Avalie esta receita',
  ingredientsHeading: 'Ingredientes',
  ingredients: [
    '2 1/4 xícaras (280g) de farinha de trigo',
    '1 colher de chá de bicarbonato de sódio',
    '1 colher de chá de sal',
    '1 xícara (230g) de manteiga sem sal, amolecida',
    '3/4 xícara (150g) de açúcar granulado',
    '3/4 xícara (165g) de açúcar mascavo',
    '2 ovos grandes',
    '2 colheres de chá de extrato de baunilha',
    '2 xícaras (340g) de gotas de chocolate meio amargo'
  ],
  instructionsHeading: 'Instruções',
  instructions: [
    'Pré-aqueça o forno a 190°C. Forre as assadeiras com papel manteiga.',
    'Em uma tigela, misture a farinha, o bicarbonato e o sal.',
    'Em uma tigela grande, bata a manteiga, o açúcar granulado e o açúcar mascavo até ficar leve e fofo.',
    'Adicione os ovos, um de cada vez, batendo bem, depois misture a baunilha.',
    'Gradualmente, incorpore os ingredientes secos até que estejam bem misturados.',
    'Adicione as gotas de chocolate e misture.',
    'Coloque colheradas arredondadas da massa nas assadeiras preparadas.',
    'Asse por 9 a 11 minutos ou até dourar.',
    'Deixe esfriar nas assadeiras por 5 minutos antes de transferir para uma grade.'
  ]
}

/** Shared by the accessible (cookies-1) and inaccessible (cookies-2) recipe pages. */
export const cookiesStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
