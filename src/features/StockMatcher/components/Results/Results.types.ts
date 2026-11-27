import type { StockMatcherData } from '../../StockMatcher.types';

export type ResultsProps = Pick<
  StockMatcherData,
  | 'stats'
  | 'currentFilter'
  | 'setCurrentFilter'
  | 'isFiltering'
  | 'filteredItems'
  | 'filterApplied'
  | 'fusionItems'
  | 'handleDownload'
  | 'handleOpenDropdown'
  | 'handleConfirmMatch'
  | 'handleSelectMatch'
  | 'handleRemoveMatch'
  | 'handleCloseDropdown'
  | 'dropdownAnchor'
  | 'selectedItem'
>;
