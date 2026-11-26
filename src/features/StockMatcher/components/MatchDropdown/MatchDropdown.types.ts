import type { StockMatcherData } from '../../StockMatcher.types';

export type MatchDropdownProps = Pick<
  StockMatcherData,
  | 'items1C'
  | 'selectedItem'
  | 'dropdownAnchor'
  | 'handleSelectMatch'
  | 'handleRemoveMatch'
  | 'handleCloseDropdown'
>;
