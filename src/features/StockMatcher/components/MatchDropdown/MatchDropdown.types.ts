import type { StockMatcherData } from '../../StockMatcher.types';

export type MatchDropdownProps = Pick<
  StockMatcherData,
  | 'fusionItems'
  | 'selectedItem'
  | 'dropdownAnchor'
  | 'handleSelectMatch'
  | 'handleRemoveMatch'
  | 'handleCloseDropdown'
>;
