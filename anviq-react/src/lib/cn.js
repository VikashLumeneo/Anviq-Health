import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge our custom font sizes, so `text-heading-1` is a size (not a colour)
// and a later `text-ink` or `text-lg` resolves correctly; same for `max-w-container`.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'max-w': [{ 'max-w': ['container'] }],
      'font-size': [
        { text: ['2xs', 'display-1', 'display-3', 'heading-1', 'heading-2', 'heading-3', 'body-lg', 'body-md', 'body-sm'] },
      ],
    },
  },
});

/** Join class names (skips empty values) and let later Tailwind classes override earlier ones. */
export const cn = (...classes) => twMerge(classes.filter(Boolean).join(' '));
