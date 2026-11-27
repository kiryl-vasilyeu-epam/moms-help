import { useCallback } from 'react';
import { hasOpenVariants, needsCheck } from '../../StockMatcher.helpers';
import type { StatusCellProps } from './StatusCell.types';

export const useStatusCell = ({ item, cellCommonProps }: StatusCellProps) => {
  const handleConfirm = useCallback(
    () => cellCommonProps.handleConfirmMatch(item.id),
    [cellCommonProps, item.id],
  );

  return {
    handleConfirm,
    isConfirmable: needsCheck(item),
    hasVariants: hasOpenVariants(item),
  };
};
