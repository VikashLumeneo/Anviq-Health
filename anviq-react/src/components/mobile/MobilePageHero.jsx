/** Dark page hero for phones (Plans, About): left-aligned, smaller title */
export default function MobilePageHero({ eyebrow, title, children, extra }) {
  return (
    <section className="bg-onyx px-5 pb-10 pt-[104px]">
      <div className="mb-4 inline-flex items-center gap-2 rounded-tag border border-secondary/35 bg-secondary/[.16] px-3 py-1.5 text-[.72rem] font-bold uppercase tracking-[.04em] text-secondary-on-dark">
        <span className="h-1.5 w-1.5 animate-blink-dot rounded-full bg-primary" />
        {eyebrow}
      </div>
      <h1 className="text-[2rem] font-extrabold leading-[1.15] text-white">{title}</h1>
      {children && <p className="mt-3.5 text-[.95rem] leading-[1.65] text-white/[.72]">{children}</p>}
      {extra}
    </section>
  );
}
