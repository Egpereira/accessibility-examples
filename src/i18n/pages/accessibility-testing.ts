import type { Translations } from '@i18n/translations'

const en = {
  title: 'Accessibility testing demo',
  description:
    'A demo page with intentional accessibility issues for testing and learning purposes.',
  heading: 'Accessibility testing demo page',
  intro:
    'This page contains intentional accessibility issues to demonstrate common problems and how to detect them. Use automated tools, manual testing, and assistive technologies to identify the issues.',
  lowContrast: {
    heading: 'Issue 1: low contrast text',
    text: 'This text has low contrast and is hard to read for people with low vision.'
  },
  missingAlt: {
    heading: 'Issue 2: images without alt text',
    /** Intentionally vague alt texts. */
    vagueAlts: ['image', 'some image']
  },
  emptyLinks: { heading: 'Issue 3: empty links' },
  missingLabels: {
    heading: 'Issue 4: form without labels',
    name: 'Name:',
    email: 'Email:',
    password: 'Password:',
    passwordPlaceholder: 'Password',
    submit: 'Submit'
  },
  emptyButtons: { heading: 'Issue 5: empty buttons' },
  genericLinks: {
    heading: 'Issue 6: generic link text',
    /** The link texts are vague on purpose: that is the issue this section shows. */
    sentences: [
      'To learn more about our services, <a href="#" class="bad-link">click here</a>.',
      'Read our latest blog post. <a href="#">Read more</a>.'
    ]
  },
  headingOrder: {
    heading: 'Issue 7: heading order problems',
    h4: 'This is an H4 (skipped H3!)',
    content: 'Content here.',
    h3: 'This H3 comes after H4',
    wrongOrder: 'Wrong order!'
  },
  invisibleFocus: {
    heading: 'Issue 8: invisible focus indicator',
    button: 'Button with no focus indicator'
  },
  goodExamples: {
    heading: 'Good examples',
    contrast: 'This text has good contrast.',
    nameLabel: 'Name (with label):',
    button: 'Button with text',
    link: 'Descriptive link text'
  },
  howToTest: {
    keyboard:
      'Press <kbd>Tab</kbd> through the page. Issue 8’s button gets focus with no visible indicator, and the empty link and button are reached but give no clue of what they do.',
    screenReader:
      'Open the lists of links, form fields and headings (<kbd>VO</kbd>+<kbd>U</kbd> in VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> in NVDA). The empty link and button and the form fields have no name, “click here” and “Read more” mean nothing out of context, and the headings jump from h2 to h4.',
    tools:
      'Run axe DevTools, Lighthouse and FastPass in Accessibility Insights for Web, and compare what each finds with the eight issues. None finds them all: the invisible focus indicator and the generic link text need a person to notice them.'
  }
}

const ptBr: typeof en = {
  title: 'Demonstração de testes de acessibilidade',
  description:
    'Uma página de demonstração com problemas de acessibilidade intencionais, para fins de teste e aprendizado.',
  heading: 'Página de demonstração de testes de acessibilidade',
  intro:
    'Esta página contém problemas de acessibilidade intencionais para demonstrar problemas comuns e como detectá-los. Use ferramentas automatizadas, testes manuais e tecnologias assistivas para identificar os problemas.',
  lowContrast: {
    heading: 'Problema 1: texto com baixo contraste',
    text: 'Este texto tem baixo contraste e é difícil de ler para pessoas com baixa visão.'
  },
  missingAlt: {
    heading: 'Problema 2: imagens sem texto alternativo',
    vagueAlts: ['imagem', 'alguma imagem']
  },
  emptyLinks: { heading: 'Problema 3: links vazios' },
  missingLabels: {
    heading: 'Problema 4: formulário sem rótulos',
    name: 'Nome:',
    email: 'E-mail:',
    password: 'Senha:',
    passwordPlaceholder: 'Senha',
    submit: 'Enviar'
  },
  emptyButtons: { heading: 'Problema 5: botões vazios' },
  genericLinks: {
    heading: 'Problema 6: texto de link genérico',
    sentences: [
      'Para saber mais sobre nossos serviços, <a href="#" class="bad-link">clique aqui</a>.',
      'Leia a publicação mais recente do nosso blog. <a href="#">Leia mais</a>.'
    ]
  },
  headingOrder: {
    heading: 'Problema 7: ordem dos títulos',
    h4: 'Este é um H4 (o H3 foi pulado!)',
    content: 'Conteúdo aqui.',
    h3: 'Este H3 vem depois do H4',
    wrongOrder: 'Ordem errada!'
  },
  invisibleFocus: {
    heading: 'Problema 8: indicador de foco invisível',
    button: 'Botão sem indicador de foco'
  },
  goodExamples: {
    heading: 'Bons exemplos',
    contrast: 'Este texto tem um bom contraste.',
    nameLabel: 'Nome (com rótulo):',
    button: 'Botão com texto',
    link: 'Texto de link descritivo'
  },
  howToTest: {
    keyboard:
      'Pressione <kbd>Tab</kbd> pela página. O botão do problema 8 recebe o foco sem nenhum indicador visível, e o link e o botão vazios são alcançados, mas não dão pista do que fazem.',
    screenReader:
      'Abra as listas de links, campos de formulário e títulos (<kbd>VO</kbd>+<kbd>U</kbd> no VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> no NVDA). O link e o botão vazios e os campos do formulário não têm nome, “clique aqui” e “Leia mais” não dizem nada fora de contexto, e os títulos pulam do h2 para o h4.',
    tools:
      'Rode o axe DevTools, o Lighthouse e o FastPass do Accessibility Insights for Web e compare o que cada um encontra com os oito problemas. Nenhum encontra todos: o indicador de foco invisível e o texto genérico de link precisam de uma pessoa para serem notados.'
  }
}

export const accessibilityTestingStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
