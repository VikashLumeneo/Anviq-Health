import { cn } from '../../lib/cn';
import Tag from './Tag';

/** Card frame with a thin primary bar on top that shows on hover */
export const cardFrame =
  'group relative overflow-hidden rounded-md border border-line bg-white transition-[border-color] duration-fast hover:border-primary ' +
  "before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-primary before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] hover:before:opacity-100";

/** White card: title, text and optional tags (journey cards, feature cards) */
export default function InfoCard({ title, text, tags, className }) {
  return (
    <div className={cn(cardFrame, 'flex h-full flex-col p-7 max-768:p-[22px]', className)}>
      <h4 className="mb-2.5 text-base font-extrabold text-ink">{title}</h4>
      <p className="mb-[18px] flex-1 text-[.92rem] leading-[1.7] text-muted">{text}</p>
      {tags?.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-2">
          {tags.map((t) => <Tag key={t}>{t}</Tag>)}
        </div>
      )}
    </div>
  );
}
