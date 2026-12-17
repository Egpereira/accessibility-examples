import type { Translations } from '@i18n/translations'

const en = {
  title: 'Accessible names and descriptions',
  description: 'Examples of how to provide accessible names and descriptions for elements.',
  intro:
    'Accessible names and descriptions are important for providing context and meaning to users, especially those with visual impairments. The following examples demonstrate different approaches to providing accessible names and descriptions for elements.',
  headings: {
    html: 'Naming techniques with HTML',
    fromContent: 'From content',
    fromElement: 'From another element',
    fromAttribute: 'From an attribute',
    aria: 'Naming techniques with ARIA',
    ariaLabelledby: 'aria-labelledby attribute',
    ariaLabel: 'aria-label attribute',
    computation: 'The computation algorithm',
    priority: 'Techniques priority example',
    descriptions: 'Accessible descriptions',
    ariaDescribedby: 'aria-describedby attribute',
    iconButtons: 'Icon button naming techniques',
    visibleLabel: 'Visible label text',
    visuallyHidden: 'Visually hidden text',
    hiddenLabelledby: 'Hidden text + aria-labelledby',
    iconAriaLabel: 'aria-label',
    svgName: 'SVG with name',
    labelInName: 'Label in name and speech recognition',
    wrong: 'Wrong implementation',
    correct: 'Correct implementation'
  },
  clickMe: 'Click me',
  homePage: 'Home page',
  externalPage: 'External page',
  opensInNewWindow: '(Opens in new window)',
  email: 'Email',
  login: 'Login',
  username: 'Username',
  password: 'Password',
  catAlt: 'Cute cat',
  send: 'Send',
  categories: 'Categories:',
  categoryLinks: ['Category 1', 'Category 2', 'Category 3'] as [string, string, string],
  firstLabel: 'First label',
  secondLabel: 'Second label',
  close: 'Close',
  sections: 'Sections',
  sectionLinks: ['Section 1', 'Section 2', 'Section 3'] as [string, string, string],
  priority: {
    ariaLabelledby: 'aria-labelledby text',
    label: 'label text',
    ariaLabel: 'aria-label text',
    title: 'title text'
  },
  buttonDescription: 'This is a description of the button.',
  emailDescription: 'Email must be a valid email address.',
  passwordRules: [
    'Must be at least 8 characters long',
    'Must contain at least one uppercase letter',
    'Must contain at least one lowercase letter',
    'Must contain at least one number',
    'Must contain at least one special character'
  ],
  like: 'Like',
  // The title printed on the cover, so it stays in English in every translation.
  bookTitle: 'Modern CSS',
  addToCart: 'Add to cart',
  addBookHiddenInside: 'Add <span class="visually-hidden">Modern CSS</span> to cart',
  addBookHiddenAfter: 'Add to cart<span class="visually-hidden">, Modern CSS</span>',
  howToTest: {
    keyboard:
      'Press <kbd>Tab</kbd> through the links, fields and buttons. Each icon button is reached and shows a focus indicator, even with no visible text.',
    screenReader:
      'Move to each control and listen to its name and description. In the label in name section, the wrong implementation’s name doesn’t contain its visible text, so someone using speech recognition who says what they see can’t activate it.',
    tools:
      'The browser’s developer tools show each element’s computed name and where it comes from (in Chrome, Elements, then Accessibility). axe DevTools reports two names that replace the visible text: those demos do it on purpose, to show the priority of naming techniques.'
  }
}

const ptBr: typeof en = {
  title: 'Nomes e descrições acessíveis',
  description: 'Exemplos de como fornecer nomes e descrições acessíveis para elementos.',
  intro:
    'Nomes e descrições acessíveis são importantes para dar contexto e significado aos usuários, especialmente às pessoas com deficiência visual. Os exemplos a seguir demonstram diferentes abordagens para fornecer nomes e descrições acessíveis para elementos.',
  headings: {
    html: 'Técnicas de nomeação com HTML',
    fromContent: 'A partir do conteúdo',
    fromElement: 'A partir de outro elemento',
    fromAttribute: 'A partir de um atributo',
    aria: 'Técnicas de nomeação com ARIA',
    ariaLabelledby: 'Atributo aria-labelledby',
    ariaLabel: 'Atributo aria-label',
    computation: 'O algoritmo de cálculo',
    priority: 'Exemplo de prioridade entre as técnicas',
    descriptions: 'Descrições acessíveis',
    ariaDescribedby: 'Atributo aria-describedby',
    iconButtons: 'Técnicas de nomeação para botões com ícone',
    visibleLabel: 'Texto de rótulo visível',
    visuallyHidden: 'Texto escondido visualmente',
    hiddenLabelledby: 'Texto escondido + aria-labelledby',
    iconAriaLabel: 'aria-label',
    svgName: 'SVG com nome',
    labelInName: 'Rótulo no nome e reconhecimento de voz',
    wrong: 'Implementação errada',
    correct: 'Implementação correta'
  },
  clickMe: 'Clique em mim',
  homePage: 'Página inicial',
  externalPage: 'Página externa',
  opensInNewWindow: '(Abre em uma nova janela)',
  email: 'E-mail',
  login: 'Entrar',
  username: 'Nome de usuário',
  password: 'Senha',
  catAlt: 'Gato fofo',
  send: 'Enviar',
  categories: 'Categorias:',
  categoryLinks: ['Categoria 1', 'Categoria 2', 'Categoria 3'],
  firstLabel: 'Primeiro rótulo',
  secondLabel: 'Segundo rótulo',
  close: 'Fechar',
  sections: 'Seções',
  sectionLinks: ['Seção 1', 'Seção 2', 'Seção 3'],
  priority: {
    ariaLabelledby: 'texto do aria-labelledby',
    label: 'texto do label',
    ariaLabel: 'texto do aria-label',
    title: 'texto do title'
  },
  buttonDescription: 'Esta é uma descrição do botão.',
  emailDescription: 'O e-mail precisa ser um endereço de e-mail válido.',
  passwordRules: [
    'Deve ter pelo menos 8 caracteres',
    'Deve conter pelo menos uma letra maiúscula',
    'Deve conter pelo menos uma letra minúscula',
    'Deve conter pelo menos um número',
    'Deve conter pelo menos um caractere especial'
  ],
  like: 'Curtir',
  bookTitle: 'Modern CSS',
  addToCart: 'Adicionar ao carrinho',
  addBookHiddenInside: 'Adicionar <span class="visually-hidden">Modern CSS</span> ao carrinho',
  addBookHiddenAfter: 'Adicionar ao carrinho<span class="visually-hidden">, Modern CSS</span>',
  howToTest: {
    keyboard:
      'Pressione <kbd>Tab</kbd> pelos links, campos e botões. Cada botão de ícone é alcançado e mostra um indicador de foco, mesmo sem texto visível.',
    screenReader:
      'Vá até cada controle e ouça o nome e a descrição dele. Na seção de rótulo no nome, o nome da implementação errada não contém o texto visível, então quem usa reconhecimento de voz e fala o que vê não consegue ativá-la.',
    tools:
      'As ferramentas de desenvolvedor do navegador mostram o nome calculado de cada elemento e de onde ele vem (no Chrome, Elements e depois Accessibility). O axe DevTools aponta dois nomes que substituem o texto visível: esses exemplos fazem isso de propósito, para mostrar a prioridade das técnicas de nomeação.'
  }
}

export const accessibleNamesStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
