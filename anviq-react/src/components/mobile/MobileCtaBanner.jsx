import Eyebrow from '../ui/Eyebrow';
import { CtaButton } from '../ui/CtaBanner';
import { openSignupTab } from '../../lib/constants';

/** Bottom call-to-action for phones: tighter box, smaller title, stacked full-width buttons */
export default function MobileCtaBanner({ title, text, actions, label = 'Call to action', eyebrow }) {
  return (
    <section className="bg-white px-4 py-10 text-center" aria-label={label}>
      <div className="rounded-lg bg-onyx px-5 pb-8 pt-9">
        {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
        <h2 className="text-[1.55rem] font-extrabold leading-[1.22] text-white">{title}</h2>
        {text && <p className="mt-3 text-[.92rem] leading-[1.6] text-white/[.72]">{text}</p>}
        <div className="mt-6 flex flex-col gap-3 [&>*]:w-full">
          {actions || <CtaButton onClick={openSignupTab}>Start Free Trial</CtaButton>}
        </div>
      </div>
    </section>
  );
}
