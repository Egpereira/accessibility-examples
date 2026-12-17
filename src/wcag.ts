import type { Locale } from '@i18n/locales'

type Criterion = {
  level: 'A' | 'AA' | 'AAA'
  /** The last part of the criterion's Understanding page URL. */
  slug: string
  name: Record<Locale, string>
}

/** The WCAG 2.2 success criteria the examples cover, by number. */
export const criteria = {
  '1.1.1': {
    level: 'A',
    slug: 'non-text-content',
    name: { en: 'Non-text content', 'pt-br': 'Conteúdo não textual' }
  },
  '1.3.1': {
    level: 'A',
    slug: 'info-and-relationships',
    name: { en: 'Info and relationships', 'pt-br': 'Informações e relações' }
  },
  '1.4.1': {
    level: 'A',
    slug: 'use-of-color',
    name: { en: 'Use of color', 'pt-br': 'Uso de cor' }
  },
  '1.4.3': {
    level: 'AA',
    slug: 'contrast-minimum',
    name: { en: 'Contrast (minimum)', 'pt-br': 'Contraste (mínimo)' }
  },
  '1.4.11': {
    level: 'AA',
    slug: 'non-text-contrast',
    name: { en: 'Non-text contrast', 'pt-br': 'Contraste não textual' }
  },
  '2.1.1': { level: 'A', slug: 'keyboard', name: { en: 'Keyboard', 'pt-br': 'Teclado' } },
  '2.4.1': {
    level: 'A',
    slug: 'bypass-blocks',
    name: { en: 'Bypass blocks', 'pt-br': 'Ignorar blocos' }
  },
  '2.4.3': {
    level: 'A',
    slug: 'focus-order',
    name: { en: 'Focus order', 'pt-br': 'Ordem do foco' }
  },
  '2.4.4': {
    level: 'A',
    slug: 'link-purpose-in-context',
    name: { en: 'Link purpose (in context)', 'pt-br': 'Finalidade do link (em contexto)' }
  },
  '2.4.6': {
    level: 'AA',
    slug: 'headings-and-labels',
    name: { en: 'Headings and labels', 'pt-br': 'Cabeçalhos e rótulos' }
  },
  '2.4.7': {
    level: 'AA',
    slug: 'focus-visible',
    name: { en: 'Focus visible', 'pt-br': 'Foco visível' }
  },
  '2.4.8': { level: 'AAA', slug: 'location', name: { en: 'Location', 'pt-br': 'Localização' } },
  '2.5.3': {
    level: 'A',
    slug: 'label-in-name',
    name: { en: 'Label in name', 'pt-br': 'Rótulo no nome' }
  },
  '3.3.2': {
    level: 'A',
    slug: 'labels-or-instructions',
    name: { en: 'Labels or instructions', 'pt-br': 'Rótulos ou instruções' }
  },
  '4.1.2': {
    level: 'A',
    slug: 'name-role-value',
    name: { en: 'Name, role, value', 'pt-br': 'Nome, função, valor' }
  }
} as const satisfies Record<string, Criterion>

export type CriterionNumber = keyof typeof criteria

/** W3C's Understanding page for a criterion, which exists in English only. */
export const understandingUrl = (criterion: CriterionNumber) =>
  `https://www.w3.org/WAI/WCAG22/Understanding/${criteria[criterion].slug}.html`
