import { useTranslation } from 'react-i18next';
import { StatsBox } from '@components';
import { useStyles } from '@hooks';
import { stylesheet } from './Stats.styles';
import { STATS } from './Stats.constants';
import type { StatsProps } from './Stats.types';

export const Stats = ({ stats }: StatsProps) => {
  const { t } = useTranslation();
  const styles = useStyles(stylesheet);

  return (
    <div css={styles.stats}>
      {STATS.map(({ id, label, tone, zeroTone }) => (
        <StatsBox
          key={id}
          flat
          label={t(label)}
          amount={stats[id]}
          tone={stats[id] === 0 && zeroTone ? zeroTone : tone}
        />
      ))}
    </div>
  );
};
