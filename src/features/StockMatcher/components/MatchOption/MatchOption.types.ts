import type { Item1C } from '../../StockMatcher.types';

export interface MatchOptionProps {
  item: Item1C;
  even: boolean;
  selected: boolean;
  onClick: (event: React.MouseEvent<HTMLDivElement>) => void;
}
