import type { StockMatcherData } from '../../StockMatcher.types';

export type ResultsProps = Pick<
  StockMatcherData,
  | 'stats'
  | 'currentFilter'
  | 'setCurrentFilter'
  | 'isFiltering'
  | 'filteredItems'
  | 'filterApplied'
  | 'items1C'
  | 'handleDownload'
  | 'handleOpenDropdown'
  | 'handleSelectMatch'
  | 'handleRemoveMatch'
  | 'handleCloseDropdown'
  | 'dropdownAnchor'
  | 'selectedItem'
>;
