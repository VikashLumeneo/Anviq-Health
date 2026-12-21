import Section from '../ui/Section';
import Eyebrow from '../ui/Eyebrow';
import { useInView } from '../../hooks/useInView';
import { TEAM } from '../../data/about';
import { cn } from '../../lib/cn';

function TeamCard({ member, index }) {
  const [ref, inView] = useInView({ threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  const delay = (index % 4) * 0.08; // soft stagger per row
  const { w, h, l, t } = member.crop;

  return (
    <div
      ref={ref}
      style={{ transition: `border-color .3s ease, opacity .6s ease ${delay}s, translate .6s ease ${delay}s` }}
      className={cn(
        'group relative w-full overflow-hidden rounded-lg border border-line px-3.5 pb-5 pt-3.5 text-center hover:border-primary max-768:px-2.5 max-768:pb-4 max-768:pt-2.5',
        "before:absolute before:inset-x-0 before:top-0 before:z-[2] before:h-1 before:bg-primary before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] hover:before:opacity-100",
        inView ? 'opacity-100 [translate:0_0]' : 'opacity-0 [translate:0_20px]',
      )}
    >
      <div className="relative aspect-[4/5.2] w-full overflow-hidden rounded-lg bg-primary-soft max-768:rounded-[14px]">
        <img
          src={`/assets/teams/${member.photo}`}
          alt={member.alt || member.name}
          className="absolute block max-w-none origin-[50%_40%] object-fill grayscale transition-[filter,transform] duration-[500ms,600ms] group-hover:scale-[1.04] group-hover:grayscale-0"
          style={{ width: `${w}%`, height: `${h}%`, left: `${l}%`, top: `${t}%` }}
        />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 px-1 max-768:flex-wrap">
        <div className="flex flex-col items-start">
          <h4 className="text-left text-[1.05rem] font-extrabold leading-[1.2] text-ink">{member.name}</h4>
          <span className="mt-2 block rounded-btn border border-line bg-white/[.62] px-3 py-[5px] text-left text-[.74rem] font-bold leading-[1.4] text-onyx">
            {member.role}
          </span>
        </div>
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[38px] w-[38px] min-w-[38px] items-center justify-center rounded-full bg-onyx text-[15px] font-bold text-white transition-[background,transform] duration-[250ms] group-hover:bg-primary focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary max-768:h-[34px] max-768:w-[34px] max-768:min-w-[34px]"
        >
          <i className="bi bi-linkedin" aria-hidden="true" />
          <span className="sr-only">LinkedIn</span>
        </a>
      </div>
    </div>
  );
}

export default function TeamSection() {
  return (
    <Section className="bg-white py-[100px] max-992:py-[70px] max-768:py-[60px]">
      <div className="mx-auto mb-[50px] max-w-[1400px] text-center max-768:mb-[35px]">
        <Eyebrow>MEET THE INNOVATORS</Eyebrow>
        <h2 className="mx-auto block w-full whitespace-nowrap text-center text-heading-1 max-992:whitespace-normal max-992:text-[34px] max-992:leading-[1.2] max-768:px-2.5 max-768:text-[28px] max-768:leading-[1.3] max-480:text-[24px]">
          The Humans Behind the Intelligent Care
        </h2>
        <p className="mx-auto mt-4 max-w-[760px] text-[15px] leading-[1.8] text-muted max-992:px-2.5 max-992:text-[14px] max-768:px-[15px] max-768:leading-[1.7]">
          We are a team of healthcare and Technology veterans united by a singular North Star: designing the future of
          equitable health. By building hand-in-hand with health systems, we handle the complexity so providers can focus on
          what matters most — their patients.
        </p>
      </div>
      <div className="grid grid-cols-4 gap-6 max-1200:grid-cols-3 max-992:grid-cols-2 max-768:gap-4 max-576:grid-cols-1">
        {TEAM.map((m, i) => <TeamCard key={m.name} member={m} index={i} />)}
      </div>
    </Section>
  );
}
