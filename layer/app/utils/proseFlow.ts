/**
 * Block rhythm taken from shadcn/typeset (https://ui.shadcn.com/docs/typeset):
 * 1.25em above every block, none above the first, and 1em right after a
 * heading because headings own the space below them.
 */
export const proseFlow = 'mt-[1.25em] first:mt-0 [:is(h1,h2,h3,h4,h5,h6)+&]:mt-[1em]';
