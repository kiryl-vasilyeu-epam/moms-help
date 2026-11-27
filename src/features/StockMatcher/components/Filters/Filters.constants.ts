import type { Filter } from './Filters.types';

export const FILTERS: Filter[] = [
  { id: 'all', label: 'stockMatcher.filters.all' },
  { id: 'exact', label: 'stockMatcher.filters.exact' },
  { id: 'fuzzy', label: 'stockMatcher.filters.fuzzy' },
  { id: 'manual', label: 'stockMatcher.filters.manual' },
  { id: 'none', label: 'stockMatcher.filters.none' },
  { id: 'variants', label: 'stockMatcher.filters.variants' },
  { id: 'check', label: 'stockMatcher.filters.check' },
];
