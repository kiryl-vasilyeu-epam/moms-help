import { memo } from 'react';
import { useStyles } from '@hooks';
import { stylesheet } from './NameCell.styles';
import type { NameCellProps } from './NameCell.types';

export const NameCell = memo(({ item }: NameCellProps) => {
  const styles = useStyles(stylesheet);

  return (
    <span css={styles.name} title={item.name}>
      {item.name}
    </span>
  );
});

NameCell.displayName = 'NameCell';
