import { useRef } from 'react';
import { useFitText, VERSE_SIZES } from './fit.ts';
import type { Quote } from './quotes.ts';

/**
 * TODAY'S THOUGHT on the home board, in the place the week's verse used to
 * hold (`WALL_CARDS.verse`): a short non-religious quote that changes every
 * day at 4 am house time (`quotes.ts`). Its type steps down to the wall's
 * 20 px floor before anything is cut, as the verse's did.
 */
export function QuoteCard({ quote }: { quote: Quote }) {
  const text = useRef<HTMLParagraphElement>(null);
  useFitText(text, VERSE_SIZES, quote.text, quote.by);
  return (
    <section className="wall-card wall-verse wall-quote" data-wall-card="verse" aria-label="Today’s thought">
      <h2 className="wall-label">Today’s thought</h2>
      <p ref={text} className="wall-v">“{quote.text}”</p>
      <p className="wall-quote-by">— {quote.by}</p>
    </section>
  );
}
