import type { Translations } from '@i18n/translations'

const en = {
  title: 'Heading levels in reusable components',
  description:
    'Examples of different methods to manage heading levels in reusable components and how they affect accessibility.',
  intro:
    'When creating reusable components in design systems, determining the appropriate heading level can be challenging since components may be used in different contexts. The following examples demonstrate different approaches to managing dynamic heading levels while maintaining proper semantic structure and accessibility.',
  descriptionLabel: 'Description',
  codeExample: 'Code example',
  liveExample: 'Live example:',
  usage: 'Usage',
  levels: { main: 'Main title', section: 'Section title', subsection: 'Subsection title' },
  levelProp: {
    heading: 'Level prop approach',
    body: 'This approach uses a <code>level</code> prop to explicitly specify the heading level when instantiating a component. The component dynamically renders the appropriate HTML heading tag (h1-h6) based on the provided level. This ensures that the heading hierarchy remains semantically correct regardless of where the component is used.'
  },
  ariaLevel: {
    heading: 'aria-level attribute approach',
    body: 'This approach uses the <code>aria-level</code> attribute to adjust the heading level in the accessibility tree. The component renders a base heading element (typically h2) but uses <code>aria-level</code> to indicate the semantic level to assistive technologies. This is useful when you want to maintain a consistent visual appearance while adjusting the semantic structure for accessibility purposes. However, this approach should be used carefully as it can create a mismatch between the visual hierarchy and the semantic structure.',
    codeComment: 'Using h2 as the base element but adjusting the semantic level with aria-level',
    liveLabel: 'h2 with aria-level'
  },
  context: {
    heading: 'React Context approach',
    body: 'This approach uses React Context to automatically manage heading levels based on the nesting context. A <code>Section</code> component automatically increments the heading level for its children, and an <code>H</code> component consumes the current level from context to render the appropriate heading tag. The context starts at level 2 (since h1 is typically the page title), and each nested <code>Section</code> increments the level automatically. This approach is particularly useful for deeply nested component structures where manually tracking heading levels would be cumbersome.',
    error: 'Heading must be inside a Section!',
    labels: {
      title: 'Title',
      heading: 'Heading',
      subHeading: 'Sub-heading',
      subSubHeading: 'Sub-sub-heading'
    }
  },
  howToTest: {
    keyboard:
      'Press <kbd>Tab</kbd> through the page: no heading takes focus. Headings are for finding your way with a screen reader, not stops for the keyboard.',
    screenReader:
      'Open the list of headings (<kbd>VO</kbd>+<kbd>U</kbd> in VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> in NVDA) and check each live example: its levels follow the section it sits in without skipping one, and the aria-level heading is announced at its aria-level, not as an h2.',
    tools:
      'HeadingsMap shows the page’s outline as a screen reader gets it, and marks skipped levels.'
  }
}

const ptBr: typeof en = {
  title: 'Níveis de título em componentes reutilizáveis',
  description:
    'Exemplos de diferentes métodos para gerenciar níveis de título em componentes reutilizáveis e como eles afetam a acessibilidade.',
  intro:
    'Ao criar componentes reutilizáveis em design systems, escolher o nível de título adequado pode ser difícil, já que os componentes podem ser usados em contextos diferentes. Os exemplos a seguir demonstram diferentes abordagens para gerenciar níveis de título dinâmicos mantendo a estrutura semântica correta e a acessibilidade.',
  descriptionLabel: 'Descrição',
  codeExample: 'Exemplo de código',
  liveExample: 'Exemplo ao vivo:',
  usage: 'Uso',
  levels: {
    main: 'Título principal',
    section: 'Título da seção',
    subsection: 'Título da subseção'
  },
  levelProp: {
    heading: 'Abordagem com a prop level',
    body: 'Esta abordagem usa uma prop <code>level</code> para especificar explicitamente o nível do título ao instanciar um componente. O componente renderiza dinamicamente a tag de título HTML adequada (h1-h6) com base no nível informado. Isso garante que a hierarquia de títulos continue semanticamente correta, independentemente de onde o componente é usado.'
  },
  ariaLevel: {
    heading: 'Abordagem com o atributo aria-level',
    body: 'Esta abordagem usa o atributo <code>aria-level</code> para ajustar o nível do título na árvore de acessibilidade. O componente renderiza um elemento de título base (normalmente h2), mas usa <code>aria-level</code> para indicar o nível semântico às tecnologias assistivas. Isso é útil quando você quer manter uma aparência visual consistente e ajustar a estrutura semântica para a acessibilidade. No entanto, esta abordagem deve ser usada com cuidado, pois pode criar uma diferença entre a hierarquia visual e a estrutura semântica.',
    codeComment: 'Usa h2 como elemento base, mas ajusta o nível semântico com aria-level',
    liveLabel: 'h2 com aria-level'
  },
  context: {
    heading: 'Abordagem com React Context',
    body: 'Esta abordagem usa o React Context para gerenciar os níveis de título automaticamente, com base no aninhamento. Um componente <code>Section</code> incrementa automaticamente o nível de título dos seus filhos, e um componente <code>H</code> lê o nível atual do contexto para renderizar a tag de título adequada. O contexto começa no nível 2 (já que o h1 normalmente é o título da página), e cada <code>Section</code> aninhada incrementa o nível automaticamente. Esta abordagem é especialmente útil em estruturas de componentes muito aninhadas, onde controlar os níveis de título manualmente seria trabalhoso.',
    error: 'O título precisa estar dentro de uma Section!',
    labels: {
      title: 'Título',
      heading: 'Subtítulo',
      subHeading: 'Sub-subtítulo',
      subSubHeading: 'Sub-sub-subtítulo'
    }
  },
  howToTest: {
    keyboard:
      'Pressione <kbd>Tab</kbd> pela página: nenhum título recebe o foco. Títulos servem para se localizar com leitor de tela, não como paradas do teclado.',
    screenReader:
      'Abra a lista de títulos (<kbd>VO</kbd>+<kbd>U</kbd> no VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> no NVDA) e confira cada exemplo ao vivo: os níveis seguem a seção em que ele está, sem pular nenhum, e o título com aria-level é anunciado no nível do aria-level, não como h2.',
    tools:
      'O HeadingsMap mostra a estrutura de títulos da página como um leitor de tela a recebe, e marca os níveis pulados.'
  }
}

export const headingsStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
