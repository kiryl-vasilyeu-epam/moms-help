import type { CellComponentProps } from '@components/ListTable/components/RowComponent/RowComponent.types';
import type { StockMatchedItem } from '../../StockMatcher.types';
import type { CellCommonProps, Columns } from '../ItemsTable/ItemsTable.types';

export type TableCellProps = CellComponentProps<
  StockMatchedItem,
  CellCommonProps,
  Columns
>;
