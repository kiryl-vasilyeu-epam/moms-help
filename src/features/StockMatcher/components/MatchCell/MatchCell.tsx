import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { useStyles } from '@hooks';
import { isDuplicate } from '../../StockMatcher.helpers';
import { useMatchCell } from './MatchCell.hooks';
import { stylesheet } from './MatchCell.styles';
import type { MatchCellProps } from './MatchCell.types';

export const MatchCell = memo((props: MatchCellProps) => {
  const { item } = props;
  const { t } = useTranslation();
  const styles = useStyles(stylesheet);
  const { handleClick } = useMatchCell(props);
  const matchTypeStyle = item.matchType !== 'exact' && styles[item.matchType];

  return (
    <div css={[styles.container, matchTypeStyle]} onClick={handleClick}>
      <span>{item.match?.name ?? t('stockMatcher.pickMatch')}</span>
      {isDuplicate(item) && (
        <span css={styles.duplicate}>
          ×{item.match?.duplicateCount} {t('stockMatcher.dropdown.duplicate')}
        </span>
      )}
    </div>
  );
});

MatchCell.displayName = 'MatchCell';
