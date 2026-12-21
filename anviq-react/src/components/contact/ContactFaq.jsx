import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { CONTACT_FAQ } from '../../data/contactFaq';

/** Native <details> accordion: works without JavaScript */
export default function ContactFaq() {
  return (
    <Section containerClassName="max-w-[820px]">
      <SectionHeader eyebrow="FAQ" title="Quick answers" />
      <div className="flex flex-col gap-3">
        {CONTACT_FAQ.map((f) => (
          <details key={f.q} className="group rounded-lg border border-line bg-white transition-[border-color] duration-200 open:border-onyx/30">
            <summary
              className="relative cursor-pointer list-none py-[18px] pl-[22px] pr-14 font-extrabold text-ink [&::-webkit-details-marker]:hidden after:absolute after:right-[18px] after:top-1/2 after:-mt-3.5 after:grid after:h-7 after:w-7 after:place-items-center after:rounded-full after:bg-surface after:text-[1.1rem] after:text-onyx after:transition-[transform,background,color] after:duration-[250ms] after:content-['+'] group-open:after:rotate-45 group-open:after:bg-onyx group-open:after:text-white"
            >
              {f.q}
            </summary>
            <p className="px-[22px] pb-[18px] leading-[1.7] text-muted [&_a]:font-bold [&_a]:text-primary-text [&_strong]:text-ink">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
