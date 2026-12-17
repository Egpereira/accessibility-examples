import { H, Section } from './ContextHeading'

type NestedContextExampleProps = {
  labels: { title: string; heading: string; subHeading: string; subSubHeading: string }
}

export const NestedContextExample = ({ labels }: NestedContextExampleProps) => {
  return (
    <Section className='grid gap-4'>
      <H>{labels.title}</H>
      <Section className='grid gap-4'>
        <H>{labels.heading}</H>
        <H>{labels.heading}</H>
        <H>{labels.heading}</H>
        <Section className='grid gap-4'>
          <H>{labels.subHeading}</H>
          <H>{labels.subHeading}</H>
          <H>{labels.subHeading}</H>
          <Section className='grid gap-4'>
            <H>{labels.subSubHeading}</H>
            <H>{labels.subSubHeading}</H>
            <H>{labels.subSubHeading}</H>
          </Section>
        </Section>
      </Section>
    </Section>
  )
}
