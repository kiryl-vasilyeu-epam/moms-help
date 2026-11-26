import type { Filter } from './Filters.types';

export const FILTERS: Filter[] = [
  { id: 'all', label: 'stockMatcher.filters.all' },
  { id: 'exact', label: 'stockMatcher.filters.exact' },
  { id: 'fuzzy', label: 'stockMatcher.filters.fuzzy' },
  { id: 'manual', label: 'stockMatcher.filters.manual' },
  { id: 'none', label: 'stockMatcher.filters.none' },
  { id: 'shortage', label: 'stockMatcher.filters.shortage' },
  { id: 'duplicate', label: 'stockMatcher.filters.duplicate' },
];
