import type { Translations } from '@i18n/translations'

const en = {
  title: 'Custom checkbox',
  description:
    'Examples of accessible custom checkbox implementations that work for keyboard users, screen readers, and touch users.',
  intro:
    'This custom checkbox is accessible for keyboard users, screen readers, and touch users! The following examples demonstrate how to create an accessible custom checkbox while maintaining all the native functionality.',
  examplesHeading: 'Custom checkbox examples',
  acceptTerms: 'I accept the terms and conditions',
  newsletter: 'Send weekly newsletter',
  disabledOption: 'Disabled option',
  comparisonHeading: 'For comparison: native checkbox',
  nativeCheckbox: 'Native browser checkbox',
  howToTest: {
    keyboard:
      'Press <kbd>Tab</kbd> to each checkbox and <kbd>Space</kbd> to check it. The focus indicator shows on the custom box, and the disabled one is skipped.',
    screenReader:
      'Each custom checkbox is announced like the native one at the end: as a checkbox, with its label and whether it’s checked. The real input is still there, only transparent.',
    tools:
      'axe DevTools finds nothing here, so check by hand what it can’t: the box’s border needs a contrast of at least 3:1 against the page, in light and dark mode. The color picker in the browser’s developer tools shows the ratio.'
  }
}

const ptBr: typeof en = {
  title: 'Checkbox personalizado',
  description:
    'Exemplos de checkboxes personalizados acessíveis, que funcionam para quem usa teclado, leitor de tela ou toque.',
  intro:
    'Este checkbox personalizado é acessível para quem usa teclado, leitor de tela ou toque! Os exemplos a seguir demonstram como criar um checkbox personalizado acessível mantendo toda a funcionalidade nativa.',
  examplesHeading: 'Exemplos de checkbox personalizado',
  acceptTerms: 'Aceito os termos e condições',
  newsletter: 'Enviar a newsletter semanal',
  disabledOption: 'Opção desabilitada',
  comparisonHeading: 'Para comparação: checkbox nativo',
  nativeCheckbox: 'Checkbox nativo do navegador',
  howToTest: {
    keyboard:
      'Pressione <kbd>Tab</kbd> até cada checkbox e <kbd>Espaço</kbd> para marcá-lo. O indicador de foco aparece na caixa personalizada, e o desabilitado é pulado.',
    screenReader:
      'Cada checkbox personalizado é anunciado como o nativo do final: como checkbox, com o seu rótulo e se está marcado. O input de verdade continua lá, só transparente.',
    tools:
      'O axe DevTools não encontra nada aqui, então confira à mão o que ele não consegue: a borda da caixa precisa de contraste de pelo menos 3:1 com a página, no modo claro e no escuro. O seletor de cor das ferramentas de desenvolvedor do navegador mostra a razão.'
  }
}

export const customCheckboxStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
