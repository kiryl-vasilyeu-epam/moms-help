import type { ReactNode } from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import TouchAppIcon from '@mui/icons-material/TouchApp';
import ErrorIcon from '@mui/icons-material/Error';
import type { StrictCssObjectWithSelectors } from '@utils';
import type { MatchType } from '../../StockMatcher.types';
import { isShortage } from '../../StockMatcher.helpers';
import type { Columns } from '../ItemsTable/ItemsTable.types';
import { MatchCell } from '../MatchCell';
import { getShortage } from './TableCell.helpers';
import type { TableCellProps } from './TableCell.types';

const STATUS_ICONS: Record<MatchType, ReactNode> = {
  exact: <CheckCircleIcon fontSize="large" />,
  fuzzy: <ReportProblemIcon fontSize="large" />,
  manual: <TouchAppIcon fontSize="large" />,
  none: <ErrorIcon fontSize="large" />,
};

type TableCellStyles = Record<
  'highlighted' | 'muted' | 'status' | MatchType,
  StrictCssObjectWithSelectors
>;

export const createColumnRenders = (
  styles: TableCellStyles,
): Record<Columns, (props: TableCellProps) => ReactNode> => ({
  index: ({ rowIndex }) => rowIndex + 1,
  name: ({ item }) => item.name,
  amount: ({ item }) => item.amount,
  name1C: MatchCell,
  amount1C: ({ item }) =>
    item.match ? (
      <span css={isShortage(item) && styles.highlighted}>
        {item.match.amount}
      </span>
    ) : (
      <span css={styles.muted}>—</span>
    ),
  shortage: ({ item }) => getShortage(item) || '',
  price1C: ({ item }) => item.match?.price.toFixed(2) ?? '',
  status: ({ item }) => (
    <div css={[styles.status, styles[item.matchType]]}>
      {STATUS_ICONS[item.matchType]}
    </div>
  ),
});
