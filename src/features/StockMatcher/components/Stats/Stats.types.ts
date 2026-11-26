import type { StatsBoxTone } from '@components';
import type { StockStats } from '../../StockMatcher.types';

export interface Stat {
  id: keyof StockStats;
  label: string;
  tone: StatsBoxTone;
  // Tone used when the value is zero (e.g. nothing missing is not alarming)
  zeroTone?: StatsBoxTone;
}

export interface StatsProps {
  stats: StockStats;
}
