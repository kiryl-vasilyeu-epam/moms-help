import type { StockMatcherData } from '../../StockMatcher.types';

export type Columns =
  | 'index'
  | 'name'
  | 'amount'
  | 'name1C'
  | 'amount1C'
  | 'shortage'
  | 'price1C'
  | 'status';

export type CellCommonProps = Pick<StockMatcherData, 'handleOpenDropdown'>;

export type ItemsTableProps = Pick<
  StockMatcherData,
  'filteredItems' | 'filterApplied' | 'handleOpenDropdown'
>;
