import { H, Section } from './ContextHeading'

export const NestedContextExample = () => {
  return (
    <Section className='grid gap-4'>
      <H>Title</H>
      <Section className='grid gap-4'>
        <H>Heading</H>
        <H>Heading</H>
        <H>Heading</H>
        <Section className='grid gap-4'>
          <H>Sub-heading</H>
          <H>Sub-heading</H>
          <H>Sub-heading</H>
          <Section className='grid gap-4'>
            <H>Sub-sub-heading</H>
            <H>Sub-sub-heading</H>
            <H>Sub-sub-heading</H>
          </Section>
        </Section>
      </Section>
    </Section>
  )
}
