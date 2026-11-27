import type { Stat } from './Stats.types';

export const STATS: Stat[] = [
  { id: 'total', label: 'stockMatcher.stats.total', tone: 'neutral' },
  { id: 'exact', label: 'stockMatcher.stats.exact', tone: 'success' },
  { id: 'fuzzy', label: 'stockMatcher.stats.fuzzy', tone: 'warning' },
  { id: 'manual', label: 'stockMatcher.stats.manual', tone: 'info' },
  {
    id: 'none',
    label: 'stockMatcher.stats.none',
    tone: 'danger',
    zeroTone: 'muted',
  },
  {
    id: 'variants',
    label: 'stockMatcher.stats.variants',
    tone: 'teal',
    zeroTone: 'muted',
  },
  {
    id: 'check',
    label: 'stockMatcher.stats.check',
    tone: 'warning',
    zeroTone: 'muted',
  },
];
