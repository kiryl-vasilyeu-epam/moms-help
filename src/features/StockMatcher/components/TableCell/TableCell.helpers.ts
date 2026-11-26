import type { StockMatchedItem } from '../../StockMatcher.types';

export const getShortage = ({ amount, match }: StockMatchedItem): number =>
  Math.max(0, amount - (match?.amount ?? 0));
