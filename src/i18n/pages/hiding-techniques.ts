import type { Translations } from '@i18n/translations'

const en = {
  title: 'Hiding Techniques',
  description:
    'Examples of different methods to hide content from the user that have different accessibility implications.',
  intro:
    'There are several techniques to hide content from the user that have different accessibility implications. The following examples demonstrate different approaches to hiding content and how they affect accessibility.',
  reference: {
    heading: 'Reference Elements',
    static: 'Static Element',
    button: 'Button Element'
  },
  opacity: {
    heading: 'Opacity: 0',
    static: 'Static Element: Opacity 0',
    button: 'Button Element: Opacity 0'
  },
  clipPath: { heading: 'Clip-path', static: 'Static Element: Clip-path' },
  offScreen: {
    heading: 'Position Off-screen',
    static: 'Static Element: Position Off-screen',
    button: 'Button Element: Position Off-screen'
  },
  visibility: {
    heading: 'Visibility: hidden',
    static: 'Static Element: Visibility hidden',
    button: 'Button Element: Visibility hidden'
  },
  display: {
    heading: 'Display: none',
    static: 'Static Element: Display none',
    button: 'Button Element: Display none'
  },
  visuallyHidden: {
    heading: 'Visually hidden class',
    button: 'Button Element: Visually hidden class',
    visibleText: 'Visible text',
    hiddenText: ' Hidden text'
  },
  hiddenAttribute: {
    heading: 'Hidden attribute',
    static: 'Static Element: Hidden attribute',
    button: 'Button Element: Hidden attribute'
  },
  disabledAttribute: {
    heading: 'Disabled attribute',
    button: 'Button Element: Disabled attribute'
  },
  inertAttribute: {
    heading: 'Inert attribute',
    static: 'Static Element: Inert attribute',
    button: 'Button Element: Inert attribute'
  },
  tabindex: {
    heading: 'Tabindex -1 attribute',
    button: 'Button Element: Tabindex -1 attribute',
    buttonAriaHidden: "Button Element: Tabindex -1 attribute and aria-hidden='true'"
  },
  ariaHidden: {
    heading: 'aria-hidden attribute',
    static: 'Static Element: aria-hidden attribute',
    button: 'Button Element: aria-hidden attribute (Do not use this!)'
  }
}

export const hidingTechniquesStrings: Translations<typeof en> = { en }
