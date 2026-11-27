import type { Columns } from './ItemsTable.types';

export const ROW_HEIGHT = 120;

export const COLUMNS: { id: Columns; label: string; weight: number }[] = [
  { id: 'index', label: 'stockMatcher.tableHeaders.number', weight: 1 },
  { id: 'name', label: 'stockMatcher.tableHeaders.name1C', weight: 6 },
  {
    id: 'fusionName',
    label: 'stockMatcher.tableHeaders.nameFusion',
    weight: 6,
  },
  { id: 'cost', label: 'stockMatcher.tableHeaders.cost', weight: 2 },
  { id: 'barcode', label: 'stockMatcher.tableHeaders.barcode', weight: 3 },
  { id: 'status', label: 'stockMatcher.tableHeaders.status', weight: 3 },
];
export const COLUMNS_IDS = COLUMNS.map(({ id }) => id);
export const COLUMNS_WEIGHT = COLUMNS.map(({ weight }) => weight);
export const COLUMNS_LABELS = COLUMNS.map(({ label }) => label);
