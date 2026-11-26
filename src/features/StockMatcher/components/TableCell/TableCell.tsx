import { memo, useMemo } from 'react';
import { useStyles } from '@hooks';
import { createColumnRenders } from './TableCell.constants';
import { stylesheet } from './TableCell.styles';
import type { TableCellProps } from './TableCell.types';

export const TableCell = memo((props: TableCellProps) => {
  const styles = useStyles(stylesheet);
  const columnRenders = useMemo(() => createColumnRenders(styles), [styles]);
  const CellComponent = columnRenders[props.columnId];

  return (
    <div css={styles.container}>
      <CellComponent {...props} />
    </div>
  );
});

TableCell.displayName = 'TableCell';
