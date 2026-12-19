/**
 * TODAY'S THOUGHT: the kitchen wall's daily, non-religious quote.
 *
 * The wall shows one quote a day from the list below, in order, starting over
 * when the list runs out. A "quote day" turns over at 4 am in the house's time
 * zone, not at midnight, so a late evening still shows that day's quote.
 * Nothing is stored: the date alone picks the quote, so every screen in the
 * house agrees and a restart changes nothing.
 *
 * To add or change quotes, edit QUOTES. Keep each one short: the card is
 * 536 x 280 on the 1920 x 1080 wall and its type steps down to 20 px.
 */

import { houseDay } from './header.ts';

export type Quote = { text: string; by: string };

export const QUOTE_TURNS_AT_HOUR = 4;

export const QUOTES: readonly Quote[] = [
  { text: 'Well done is better than well said.', by: 'Benjamin Franklin' },
  { text: 'Fall seven times, stand up eight.', by: 'Japanese proverb' },
  { text: 'The best way out is always through.', by: 'Robert Frost' },
  { text: 'Not all those who wander are lost.', by: 'J. R. R. Tolkien' },
  { text: 'Courage is grace under pressure.', by: 'Ernest Hemingway' },
  { text: 'Imagination is more important than knowledge.', by: 'Albert Einstein' },
  { text: 'Life is like riding a bicycle. To keep your balance, you must keep moving.', by: 'Albert Einstein' },
  { text: 'Knowing is not enough; we must apply. Willing is not enough; we must do.', by: 'Johann Wolfgang von Goethe' },
  { text: 'You miss 100% of the shots you don’t take.', by: 'Wayne Gretzky' },
  { text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', by: 'Will Durant' },
  { text: 'Try to be a rainbow in someone’s cloud.', by: 'Maya Angelou' },
  { text: 'If you want to go fast, go alone. If you want to go far, go together.', by: 'African proverb' },
  { text: 'The more that you read, the more things you will know. The more that you learn, the more places you’ll go.', by: 'Dr. Seuss' },
  { text: 'Nothing in life is to be feared, it is only to be understood.', by: 'Marie Curie' },
  { text: 'The best time to plant a tree was twenty years ago. The second best time is now.', by: 'Chinese proverb' },
  { text: 'A smooth sea never made a skilled sailor.', by: 'English proverb' },
  { text: 'I am not afraid of storms, for I am learning how to sail my ship.', by: 'Louisa May Alcott' },
  { text: 'Great things are done by a series of small things brought together.', by: 'Vincent van Gogh' },
  { text: 'Alone we can do so little; together we can do so much.', by: 'Helen Keller' },
  { text: 'We do not remember days, we remember moments.', by: 'Cesare Pavese' },
  { text: 'Dwell on the beauty of life. Watch the stars, and see yourself running with them.', by: 'Marcus Aurelius' },
  { text: 'We are all in the gutter, but some of us are looking at the stars.', by: 'Oscar Wilde' },
  { text: 'Hope is the thing with feathers that perches in the soul.', by: 'Emily Dickinson' },
  { text: 'What you do makes a difference, and you have to decide what kind of difference you want to make.', by: 'Jane Goodall' },
  { text: 'The only way to do great work is to love what you do.', by: 'Steve Jobs' },
  { text: 'Little by little, one travels far.', by: 'Spanish proverb' },
  { text: 'Do what you can, with what you have, where you are.', by: 'Theodore Roosevelt' },
  { text: 'Start where you are. Use what you have. Do what you can.', by: 'Arthur Ashe' },
  { text: 'Act as if what you do makes a difference. It does.', by: 'William James' },
  { text: 'Energy and persistence conquer all things.', by: 'Benjamin Franklin' },
  { text: 'The man who moves a mountain begins by carrying away small stones.', by: 'Chinese proverb' },
  { text: 'The expert in anything was once a beginner.', by: 'Helen Hayes' },
  { text: 'If you want to lift yourself up, lift up someone else.', by: 'Booker T. Washington' },
  { text: 'Laughter is the shortest distance between two people.', by: 'Victor Borge' },
  { text: 'Many hands make light work.', by: 'English proverb' },
  { text: 'Today a reader, tomorrow a leader.', by: 'Margaret Fuller' },
  { text: 'There is no friend as loyal as a book.', by: 'Ernest Hemingway' },
  { text: 'Strive not to be a success, but rather to be of value.', by: 'Albert Einstein' },
  { text: 'No act of kindness, no matter how small, is ever wasted.', by: 'Aesop' },
  { text: 'The journey of a thousand miles begins with a single step.', by: 'Lao Tzu' },
  { text: 'A journey is best measured in friends, rather than miles.', by: 'Tim Cahill' },
  { text: 'Every child is an artist. The problem is how to remain an artist once we grow up.', by: 'Pablo Picasso' },
  { text: 'Optimism is the faith that leads to achievement.', by: 'Helen Keller' },
  { text: 'Practice makes progress.', by: 'Proverb' },
];

const DAY_MS = 86_400_000;

/** The house day a quote belongs to: the house's date, read four hours earlier. */
export function quoteDay(now: Date, turnsAtHour = QUOTE_TURNS_AT_HOUR): string {
  return houseDay(new Date(now.getTime() - turnsAtHour * 3_600_000));
}

/** The quote for a quote day (`YYYY-MM-DD`): the next one in the list each day, round and round. */
export function quoteFor(day: string, list: readonly Quote[] = QUOTES): Quote {
  const index = Math.floor(Date.parse(`${day}T12:00:00Z`) / DAY_MS);
  return list[((index % list.length) + list.length) % list.length]!;
}

/** Today's quote on the wall at `now`. */
export function todaysQuote(now: Date): Quote {
  return quoteFor(quoteDay(now));
}
