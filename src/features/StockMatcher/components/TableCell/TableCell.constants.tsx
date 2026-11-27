import type { ReactNode } from 'react';
import type { Columns } from '../ItemsTable/ItemsTable.types';
import { MatchCell } from '../MatchCell';
import { NameCell } from '../NameCell';
import { StatusCell } from '../StatusCell';
import type { TableCellProps } from './TableCell.types';

export const COLUMN_RENDERS: Record<
  Columns,
  (props: TableCellProps) => ReactNode
> = {
  index: ({ rowIndex }) => rowIndex + 1,
  name: NameCell,
  fusionName: MatchCell,
  cost: ({ item }) => item.match?.cost ?? '',
  barcode: ({ item }) => item.match?.barcode ?? '',
  status: StatusCell,
};
