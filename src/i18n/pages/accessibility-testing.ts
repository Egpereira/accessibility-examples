import type { Translations } from '@i18n/translations'

const en = {
  title: 'Accessibility Testing Demo',
  description:
    'A demo page with intentional accessibility issues for testing and learning purposes.',
  heading: 'Accessibility Testing Demo Page',
  intro:
    'This page contains intentional accessibility issues to demonstrate common problems and how to detect them. Use automated tools, manual testing, and assistive technologies to identify the issues.',
  lowContrast: {
    heading: 'Issue 1: Low Contrast Text',
    text: 'This text has low contrast and is hard to read for people with low vision.'
  },
  missingAlt: {
    heading: 'Issue 2: Images Without Alt Text',
    /** Intentionally vague alt texts. */
    vagueAlts: ['image', 'some image']
  },
  emptyLinks: { heading: 'Issue 3: Empty Links' },
  missingLabels: {
    heading: 'Issue 4: Form Without Labels',
    name: 'Name:',
    email: 'Email:',
    password: 'Password:',
    passwordPlaceholder: 'Password',
    submit: 'Submit'
  },
  emptyButtons: { heading: 'Issue 5: Empty Buttons' },
  genericLinks: {
    heading: 'Issue 6: Generic Link Text',
    /** The link texts are vague on purpose: that is the issue this section shows. */
    sentences: [
      'To learn more about our services, <a href="#" class="bad-link">click here</a>.',
      'Read our latest blog post. <a href="#">Read more</a>.'
    ]
  },
  headingOrder: {
    heading: 'Issue 7: Heading Order Problems',
    h4: 'This is an H4 (skipped H3!)',
    content: 'Content here.',
    h3: 'This H3 Comes After H4',
    wrongOrder: 'Wrong order!'
  },
  invisibleFocus: {
    heading: 'Issue 8: Invisible Focus Indicator',
    button: 'Button with no focus indicator'
  },
  goodExamples: {
    heading: 'Good Examples',
    contrast: 'This text has good contrast.',
    nameLabel: 'Name (with label):',
    button: 'Button with Text',
    link: 'Descriptive Link Text'
  }
}

const ptBr: typeof en = {
  title: 'Demonstração de Testes de Acessibilidade',
  description:
    'Uma página de demonstração com problemas de acessibilidade intencionais, para fins de teste e aprendizado.',
  heading: 'Página de Demonstração de Testes de Acessibilidade',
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
  }
}

export const accessibilityTestingStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
