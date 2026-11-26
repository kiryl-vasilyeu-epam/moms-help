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
    id: 'duplicate',
    label: 'stockMatcher.stats.duplicate',
    tone: 'info',
    zeroTone: 'muted',
  },
];
