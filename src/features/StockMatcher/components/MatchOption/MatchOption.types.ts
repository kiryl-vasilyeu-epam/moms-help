import type { FusionItem } from '../../StockMatcher.types';

export interface MatchOptionProps {
  item: FusionItem;
  even: boolean;
  selected: boolean;
  onClick: (event: React.MouseEvent<HTMLDivElement>) => void;
}
