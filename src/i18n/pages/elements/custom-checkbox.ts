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

export const customCheckboxStrings: Translations<typeof en> = { en }
