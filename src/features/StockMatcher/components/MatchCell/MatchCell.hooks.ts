import { useCallback } from 'react';
import type { MatchCellProps } from './MatchCell.types';

export const useMatchCell = ({ item, cellCommonProps }: MatchCellProps) => {
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) =>
      cellCommonProps.handleOpenDropdown({
        anchor: event.currentTarget,
        itemId: item.id,
      }),
    [cellCommonProps, item.id],
  );

  return { handleClick };
};
