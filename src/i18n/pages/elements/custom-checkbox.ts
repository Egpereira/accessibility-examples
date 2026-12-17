import type { Translations } from '@i18n/translations'

const en = {
  title: 'Custom Checkbox',
  description:
    'Examples of accessible custom checkbox implementations that work for keyboard users, screen readers, and touch users.',
  intro:
    'This custom checkbox is accessible for keyboard users, screen readers, and touch users! The following examples demonstrate how to create an accessible custom checkbox while maintaining all the native functionality.',
  examplesHeading: 'Custom Checkbox Examples',
  acceptTerms: 'I accept the terms and conditions',
  newsletter: 'Send weekly newsletter',
  disabledOption: 'Disabled option',
  comparisonHeading: 'For Comparison: Native Checkbox',
  nativeCheckbox: 'Native browser checkbox'
}

const ptBr: typeof en = {
  title: 'Checkbox Personalizado',
  description:
    'Exemplos de checkboxes personalizados acessíveis, que funcionam para quem usa teclado, leitor de tela ou toque.',
  intro:
    'Este checkbox personalizado é acessível para quem usa teclado, leitor de tela ou toque! Os exemplos a seguir demonstram como criar um checkbox personalizado acessível mantendo toda a funcionalidade nativa.',
  examplesHeading: 'Exemplos de checkbox personalizado',
  acceptTerms: 'Aceito os termos e condições',
  newsletter: 'Enviar a newsletter semanal',
  disabledOption: 'Opção desabilitada',
  comparisonHeading: 'Para comparação: checkbox nativo',
  nativeCheckbox: 'Checkbox nativo do navegador'
}

export const customCheckboxStrings: Translations<typeof en> = { en, 'pt-br': ptBr }
