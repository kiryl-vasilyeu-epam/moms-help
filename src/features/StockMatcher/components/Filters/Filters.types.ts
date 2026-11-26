import type { FilterType, StockMatcherData } from '../../StockMatcher.types';

export interface Filter {
  id: FilterType;
  label: string;
}

export type FiltersProps = Pick<
  StockMatcherData,
  'currentFilter' | 'setCurrentFilter' | 'isFiltering'
>;
