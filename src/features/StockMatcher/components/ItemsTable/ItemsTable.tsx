import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ListTable } from '@components';
import { useStyles } from '@hooks';
import { TableCell } from '../TableCell';
import {
  COLUMNS_IDS,
  COLUMNS_LABELS,
  COLUMNS_WEIGHT,
  ROW_HEIGHT,
} from './ItemsTable.constants';
import { createGetRowStyles } from './ItemsTable.helpers';
import { stylesheet } from './ItemsTable.styles';
import type { ItemsTableProps } from './ItemsTable.types';

export const ItemsTable = memo(
  ({
    filteredItems,
    filterApplied,
    handleOpenDropdown,
    handleConfirmMatch,
  }: ItemsTableProps) => {
    const { t } = useTranslation();
    const styles = useStyles(stylesheet);
    const headers = useMemo(() => COLUMNS_LABELS.map((label) => t(label)), [t]);
    const getRowStyles = useMemo(() => createGetRowStyles(styles), [styles]);
    const cellCommonProps = useMemo(
      () => ({ handleOpenDropdown, handleConfirmMatch }),
      [handleOpenDropdown, handleConfirmMatch],
    );

    return (
      <ListTable
        itemHeight={ROW_HEIGHT}
        headerLabels={headers}
        columnIds={COLUMNS_IDS}
        columnsWeight={COLUMNS_WEIGHT}
        items={filteredItems}
        CellComponent={TableCell}
        getRowStyles={filterApplied ? undefined : getRowStyles}
        cellCommonProps={cellCommonProps}
      />
    );
  },
);

ItemsTable.displayName = 'ItemsTable';
