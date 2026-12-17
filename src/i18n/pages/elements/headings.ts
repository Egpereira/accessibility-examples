import type { Translations } from '@i18n/translations'

const en = {
  title: 'Heading Levels in Reusable Components',
  description:
    'Examples of different methods to manage heading levels in reusable components and how they affect accessibility.',
  intro:
    'When creating reusable components in design systems, determining the appropriate heading level can be challenging since components may be used in different contexts. The following examples demonstrate different approaches to managing dynamic heading levels while maintaining proper semantic structure and accessibility.',
  descriptionLabel: 'Description',
  codeExample: 'Code Example',
  liveExample: 'Live Example:',
  usage: 'Usage',
  levels: { main: 'Main Title', section: 'Section Title', subsection: 'Subsection Title' },
  levelProp: {
    heading: 'Level Prop Approach',
    body: 'This approach uses a <code>level</code> prop to explicitly specify the heading level when instantiating a component. The component dynamically renders the appropriate HTML heading tag (h1-h6) based on the provided level. This ensures that the heading hierarchy remains semantically correct regardless of where the component is used.'
  },
  ariaLevel: {
    heading: 'Aria-Level Attribute Approach',
    body: 'This approach uses the <code>aria-level</code> attribute to adjust the heading level in the accessibility tree. The component renders a base heading element (typically h2) but uses <code>aria-level</code> to indicate the semantic level to assistive technologies. This is useful when you want to maintain a consistent visual appearance while adjusting the semantic structure for accessibility purposes. However, this approach should be used carefully as it can create a mismatch between the visual hierarchy and the semantic structure.',
    codeComment: 'Using h2 as the base element but adjusting the semantic level with aria-level',
    liveLabel: 'h2 with aria-level'
  },
  context: {
    heading: 'React Context Approach',
    body: 'This approach uses React Context to automatically manage heading levels based on the nesting context. A <code>Section</code> component automatically increments the heading level for its children, and an <code>H</code> component consumes the current level from context to render the appropriate heading tag. The context starts at level 2 (since h1 is typically the page title), and each nested <code>Section</code> increments the level automatically. This approach is particularly useful for deeply nested component structures where manually tracking heading levels would be cumbersome.',
    error: 'Heading must be inside a Section!',
    labels: {
      title: 'Title',
      heading: 'Heading',
      subHeading: 'Sub-heading',
      subSubHeading: 'Sub-sub-heading'
    }
  }
}

export const headingsStrings: Translations<typeof en> = { en }
