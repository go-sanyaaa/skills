import { rect, tick, head } from './construction.mjs';

export const DRAWINGS = {
  Window: rect(2.75, 3.5, 18.5, 17, 5) + '<path class="k" d="M3 9h18"/>',
  CheckSquare: rect(2.75, 2.75, 18.5, 18.5, 5) + tick([7, 12], [10.5, 15.5], [17, 8.5]),
  ArrowRight: '<path d="M3 12h18"/>' + head(21, 12, 'right', 6, 6),
};

export const ALIASES = { Confirm: 'CheckSquare' };
