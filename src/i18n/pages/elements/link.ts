import type { Translations } from '@i18n/translations'

const en = {
  title: 'Links',
  description:
    'Examples of different methods to simulate a link and how they affect the experience of different users.',
  intro:
    'Links are an important part of any website. They allow users to navigate to other pages or resources. The following examples demonstrate the difference from a properly built link and non-accessible alternatives and how they affect the user experience.',
  homePage: 'Home page',
  click: {
    heading: 'Span with on click event',
    behavior: ['Needs JavaScript to work', 'Clickable with a mouse, finger or pointer device']
  },
  clickIndex: {
    heading: 'Span with on click event and tab index',
    behavior: [
      'Needs JavaScript to work',
      'Clickable with a mouse, finger or pointer device',
      'Has a visible focus indicator'
    ]
  },
  clickIndexKeyboard: {
    heading: 'Span with on click event, tab index and keyboard click handler',
    behavior: [
      'Needs JavaScript to work',
      'Clickable with a mouse, finger or pointer device',
      'Has a visible focus indicator',
      'Can be activated using the <kbd>Enter</kbd> key, but requires a manual keyboard handler'
    ]
  },
  clickIndexKeyboardRole: {
    heading: 'Span with on click event, tab index, keyboard click handler and "link" role',
    behavior: [
      'Needs JavaScript to work',
      'Clickable with a mouse, finger or pointer device',
      'Has a visible focus indicator',
      'Can be activated using the <kbd>Enter</kbd> key, but requires a manual keyboard handler',
      'Is identified as a link by screen readers'
    ]
  },
  buttonRole: {
    heading: 'Button with "link" role',
    behavior: [
      'Needs JavaScript to work',
      'Clickable with a mouse, finger or pointer device',
      'Has a visible focus indicator by default',
      'Can be activated using the <kbd>Enter</kbd> or <kbd>Space</kbd> (not default for links) keys without a manual keyboard handler',
      'Is identified as a link by screen readers'
    ]
  },
  properLink: {
    heading: 'Proper link',
    behavior: [
      'Does not need JavaScript to work',
      'Clickable with a mouse, finger or pointer device',
      'Has a visible focus indicator by default',
      'Can be activated using the <kbd>Enter</kbd> key without the need for a manual keyboard handler',
      'Is identified as a link by screen readers',
      'Enables certain browsers to display the target URL',
      'Enables the contextual menu on right click with features like opening in a new window or tab'
    ]
  },
  howToTest: {
    keyboard:
      'Press <kbd>Tab</kbd> through the examples. The first span is never reached, and the second gets focus but does nothing on <kbd>Enter</kbd>. The others open their link with <kbd>Enter</kbd>, and only the button also reacts to <kbd>Space</kbd>.',
    screenReader:
      'Move through the examples and listen to how each one is announced: the first three are read as plain text, the last three as links. Open the list of links (<kbd>VO</kbd>+<kbd>U</kbd> in VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> in NVDA): only those three are in it.',
    tools:
      'Run axe DevTools or Lighthouse: neither reports the spans, because a span with a click handler is valid HTML. The Tab stops tool in Accessibility Insights for Web shows which examples the keyboard reaches.'
  }
}

const ptBr: typeof en = {
  title: 'Links',
  description:
    'Exemplos de diferentes métodos para simular um link e como eles afetam a experiência de diferentes usuários.',
  intro:
    'Os links são uma parte importante de qualquer site. Eles permitem que os usuários naveguem para outras páginas ou recursos. Os exemplos a seguir demonstram a diferença entre um link criado corretamente e alternativas não acessíveis e como elas afetam a experiência do usuário.',
  homePage: 'Página inicial',
  click: {
    heading: 'Span com evento de clique',
    behavior: [
      'Precisa de JavaScript para funcionar',
      'Clicável com um mouse, dedo ou dispositivo de apontamento'
    ]
  },
  clickIndex: {
    heading: 'Span com evento de clique e tab index',
    behavior: [
      'Precisa de JavaScript para funcionar',
      'Clicável com um mouse, dedo ou dispositivo de apontamento',
      'Possui um indicador de foco visível'
    ]
  },
  clickIndexKeyboard: {
    heading: 'Span com evento de clique, tab index e handler de clique do teclado',
    behavior: [
      'Precisa de JavaScript para funcionar',
      'Clicável com um mouse, dedo ou dispositivo de apontamento',
      'Possui um indicador de foco visível',
      'Pode ser ativado usando a tecla <kbd>Enter</kbd>, mas requer um handler de clique do teclado manual'
    ]
  },
  clickIndexKeyboardRole: {
    heading:
      'Span com evento de clique, tab index, handler de clique do teclado e função (role) de "link"',
    behavior: [
      'Precisa de JavaScript para funcionar',
      'Clicável com um mouse, dedo ou dispositivo de apontamento',
      'Possui um indicador de foco visível',
      'Pode ser ativado usando a tecla <kbd>Enter</kbd>, mas requer um handler de clique do teclado manual',
      'É identificado como um link por leitores de tela'
    ]
  },
  buttonRole: {
    heading: 'Botão com função (role) de "link"',
    behavior: [
      'Precisa de JavaScript para funcionar',
      'Clicável com um mouse, dedo ou dispositivo de apontamento',
      'Possui um indicador de foco visível por padrão',
      'Pode ser ativado usando as teclas <kbd>Enter</kbd> ou <kbd>Espaço</kbd> (não padrão para links) sem um handler de clique do teclado manual',
      'É identificado como um link por leitores de tela'
    ]
  },
  properLink: {
    heading: 'Link correto',
    behavior: [
      'Não precisa de JavaScript para funcionar',
      'Clicável com um mouse, dedo ou dispositivo de apontamento',
      'Possui um indicador de foco visível por padrão',
      'Pode ser ativado usando a tecla <kbd>Enter</kbd> sem a necessidade de um handler de clique do teclado manual',
      'É identificado como um link por leitores de tela',
      'Permite que determinados navegadores exibam o URL de destino',
      'Ativa o menu contextual ao clicar com o botão direito do mouse com recursos como abrir em uma nova janela ou guia'
    ]
  },
  howToTest: {
    keyboard:
      'Pressione <kbd>Tab</kbd> pelos exemplos. O primeiro span nunca é alcançado, e o segundo recebe o foco, mas não faz nada com <kbd>Enter</kbd>. Os outros abrem o link com <kbd>Enter</kbd>, e só o botão também responde ao <kbd>Espaço</kbd>.',
    screenReader:
      'Percorra os exemplos e ouça como cada um é anunciado: os três primeiros são lidos como texto comum, os três últimos como links. Abra a lista de links (<kbd>VO</kbd>+<kbd>U</kbd> no VoiceOver, <kbd>NVDA</kbd>+<kbd>F7</kbd> no NVDA): só esses três aparecem nela.',
    tools:
      'Rode o axe DevTools ou o Lighthouse: nenhum dos dois aponta os spans, porque um span com evento de clique é HTML válido. A ferramenta Tab stops do Accessibility Insights for Web mostra quais exemplos o teclado alcança.'
  }
}

export const linkStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
