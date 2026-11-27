import type { StockMatcherData } from '../../StockMatcher.types';

export type Columns =
  | 'index'
  | 'name'
  | 'fusionName'
  | 'cost'
  | 'barcode'
  | 'status';

export type CellCommonProps = Pick<
  StockMatcherData,
  'handleOpenDropdown' | 'handleConfirmMatch'
>;

export type ItemsTableProps = Pick<
  StockMatcherData,
  | 'filteredItems'
  | 'filterApplied'
  | 'handleOpenDropdown'
  | 'handleConfirmMatch'
>;
