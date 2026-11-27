import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { useStyles } from '@hooks';
import {
  hasOpenVariants,
  isAmbiguous,
  needsCheck,
} from '../../StockMatcher.helpers';
import { useMatchCell } from './MatchCell.hooks';
import { stylesheet } from './MatchCell.styles';
import type { MatchCellProps } from './MatchCell.types';

export const MatchCell = memo((props: MatchCellProps) => {
  const { item } = props;
  const { t } = useTranslation();
  const styles = useStyles(stylesheet);
  const { handleClick } = useMatchCell(props);
  const containerStyles = [
    styles.container,
    needsCheck(item) && styles.needsCheck,
    hasOpenVariants(item) && styles.variants,
    item.matchType === 'manual' && styles.manual,
    item.matchType === 'none' && styles.none,
  ];

  return (
    <div css={containerStyles} onClick={handleClick}>
      <span css={styles.name} title={item.match?.name}>
        {item.match?.name ?? t('stockMatcher.pickMatch')}
      </span>
      {isAmbiguous(item) && (
        <span
          css={[
            styles.variantsLabel,
            hasOpenVariants(item) && styles.variantsLabelTeal,
          ]}
        >
          {t('stockMatcher.variants', { count: item.candidateIds.length })}
        </span>
      )}
    </div>
  );
});

MatchCell.displayName = 'MatchCell';
