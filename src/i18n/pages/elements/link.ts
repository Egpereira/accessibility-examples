import type { Translations } from '@i18n/translations'

const en = {
  title: 'Links',
  description:
    'Examples of different methods to simulate a link and how they affect the experience of different users.',
  intro:
    'Links are an important part of any website. They allow users to navigate to other pages or resources. The following examples demonstrate the difference from a properly built link and non-accessible alternatives and how they affect the user experience.',
  homePage: 'Home Page',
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
  }
}

const ptBr: typeof en = {
  title: 'Links',
  description:
    'Exemplos de diferentes métodos para simular um link e como eles afetam a experiência de diferentes usuários.',
  intro:
    'Os links são uma parte importante de qualquer site. Eles permitem que os usuários naveguem para outras páginas ou recursos. Os exemplos a seguir demonstram a diferença entre um link criado corretamente e alternativas não acessíveis e como elas afetam a experiência do usuário.',
  homePage: 'Página Inicial',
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
  }
}

export const linkStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
