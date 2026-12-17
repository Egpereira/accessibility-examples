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

export const accessibilityTestingStrings: Translations<typeof en> = { en }
