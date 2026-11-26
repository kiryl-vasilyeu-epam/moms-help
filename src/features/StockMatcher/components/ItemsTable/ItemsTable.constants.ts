import type { Columns } from './ItemsTable.types';

export const ROW_HEIGHT = 90;

export const COLUMNS: { id: Columns; label: string; weight: number }[] = [
  { id: 'index', label: 'stockMatcher.tableHeaders.number', weight: 1 },
  { id: 'name', label: 'stockMatcher.tableHeaders.name', weight: 6 },
  { id: 'amount', label: 'stockMatcher.tableHeaders.quantity', weight: 2 },
  { id: 'name1C', label: 'stockMatcher.tableHeaders.name1C', weight: 6 },
  { id: 'amount1C', label: 'stockMatcher.tableHeaders.quantity1C', weight: 2 },
  { id: 'shortage', label: 'stockMatcher.tableHeaders.shortage', weight: 2 },
  { id: 'price1C', label: 'stockMatcher.tableHeaders.price1C', weight: 2 },
  { id: 'status', label: 'stockMatcher.tableHeaders.status', weight: 2 },
];
export const COLUMNS_IDS = COLUMNS.map(({ id }) => id);
export const COLUMNS_WEIGHT = COLUMNS.map(({ weight }) => weight);
export const COLUMNS_LABELS = COLUMNS.map(({ label }) => label);
