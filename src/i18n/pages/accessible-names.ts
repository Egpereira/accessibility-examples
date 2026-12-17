import type { Translations } from '@i18n/translations'

const en = {
  title: 'Accessible Names and Descriptions',
  description: 'Examples of how to provide accessible names and descriptions for elements.',
  intro:
    'Accessible names and descriptions are important for providing context and meaning to users, especially those with visual impairments. The following examples demonstrate different approaches to providing accessible names and descriptions for elements.',
  headings: {
    html: 'Naming Techniques with HTML',
    fromContent: 'From Content',
    fromElement: 'From another Element',
    fromAttribute: 'From an Attribute',
    aria: 'Naming Techniques with ARIA',
    ariaLabelledby: 'aria-labelledby attribute',
    ariaLabel: 'aria-label attribute',
    computation: 'The Computation Algorithm',
    priority: 'Techniques Priority Example',
    descriptions: 'Accessible Descriptions',
    ariaDescribedby: 'aria-describedby attribute',
    iconButtons: 'Icon Button Naming Techniques',
    visibleLabel: 'Visible Label Text',
    visuallyHidden: 'Visually Hidden Text',
    hiddenLabelledby: 'Hidden Text + aria-labelledby',
    iconAriaLabel: 'aria-label',
    svgName: 'SVG with Name',
    labelInName: 'Label in Name and Speech Recognition',
    wrong: 'Wrong Implementation',
    correct: 'Correct Implementation'
  },
  clickMe: 'Click me',
  homePage: 'Home Page',
  externalPage: 'External Page',
  opensInNewWindow: '(Opens in new window)',
  email: 'Email',
  login: 'Login',
  username: 'Username',
  password: 'Password',
  catAlt: 'Cute cat',
  send: 'Send',
  categories: 'Categories:',
  categoryLinks: ['Category 1', 'Category 2', 'Category 3'] as [string, string, string],
  firstLabel: 'First Label',
  secondLabel: 'Second Label',
  close: 'Close',
  sections: 'Sections',
  sectionLinks: ['Section 1', 'Section 2', 'Section 3'] as [string, string, string],
  priority: {
    ariaLabelledby: 'aria-labelledby text',
    label: 'label text',
    ariaLabel: 'aria-label text',
    title: 'title text'
  },
  buttonDescription: 'This is a description of the button.',
  emailDescription: 'Email must be a valid email address.',
  passwordRules: [
    'Must be at least 8 characters long',
    'Must contain at least one uppercase letter',
    'Must contain at least one lowercase letter',
    'Must contain at least one number',
    'Must contain at least one special character'
  ],
  favorite: 'Favorite',
  // The title printed on the cover, so it stays in English in every translation.
  bookTitle: 'Modern CSS',
  addToCart: 'Add to Cart',
  addBookHiddenInside: 'Add <span class="visually-hidden">Modern CSS</span> to Cart',
  addBookHiddenAfter: 'Add to Cart<span class="visually-hidden">, Modern CSS</span>'
}

export const accessibleNamesStrings: Translations<typeof en> = { en }
