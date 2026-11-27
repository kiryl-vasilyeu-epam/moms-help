import type { StrictCssObjectWithSelectors } from '@utils';
import { hasOpenVariants } from '../../StockMatcher.helpers';
import type { MatchType, StockMatchedItem } from '../../StockMatcher.types';

interface ItemsTableStyles {
  rowFuzzy: StrictCssObjectWithSelectors;
  rowVariants: StrictCssObjectWithSelectors;
  rowManual: StrictCssObjectWithSelectors;
  rowUnmatched: StrictCssObjectWithSelectors;
}

export const createGetRowStyles = (styles: ItemsTableStyles) => {
  const rowStyles: Record<MatchType, StrictCssObjectWithSelectors | null> = {
    exact: null,
    fuzzy: styles.rowFuzzy,
    manual: styles.rowManual,
    none: styles.rowUnmatched,
  };
  return (item: StockMatchedItem) =>
    hasOpenVariants(item) ? styles.rowVariants : rowStyles[item.matchType];
};
