import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Tooltip } from '@mui/material';
import { useStyles } from '@hooks';
import {
  ConfirmIcon,
  NeedsCheckIcon,
  STATUS_ICONS,
  VariantsIcon,
} from './StatusCell.constants';
import { useStatusCell } from './StatusCell.hooks';
import { stylesheet } from './StatusCell.styles';
import type { StatusCellProps } from './StatusCell.types';

export const StatusCell = memo((props: StatusCellProps) => {
  const { item } = props;
  const { t } = useTranslation();
  const styles = useStyles(stylesheet);
  const { handleConfirm, isConfirmable, hasVariants } = useStatusCell(props);
  const CheckIcon = hasVariants ? VariantsIcon : NeedsCheckIcon;

  if (!isConfirmable) {
    const Icon = STATUS_ICONS[item.matchType];
    return (
      <div css={[styles.status, styles[item.matchType]]}>
        <Icon fontSize="large" />
      </div>
    );
  }

  return (
    <Tooltip title={t('stockMatcher.confirmHint')} arrow enterDelay={300}>
      <button
        css={[styles.confirmButton, hasVariants && styles.confirmVariants]}
        onClick={handleConfirm}
      >
        <span className="check-icon" css={styles.icon}>
          <CheckIcon fontSize="large" />
        </span>
        <span className="confirm-icon" css={styles.icon}>
          <ConfirmIcon fontSize="large" />
        </span>
        {t('stockMatcher.confirm')}
      </button>
    </Tooltip>
  );
});

StatusCell.displayName = 'StatusCell';
