import { memo } from 'react';
import { useStyles } from '@hooks';
import { COLUMN_RENDERS } from './TableCell.constants';
import { stylesheet } from './TableCell.styles';
import type { TableCellProps } from './TableCell.types';

export const TableCell = memo((props: TableCellProps) => {
  const styles = useStyles(stylesheet);
  const CellComponent = COLUMN_RENDERS[props.columnId];

  return (
    <div css={styles.container}>
      <CellComponent {...props} />
    </div>
  );
});

TableCell.displayName = 'TableCell';
