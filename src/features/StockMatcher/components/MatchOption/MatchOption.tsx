import { memo } from 'react';
import { useStyles } from '@hooks';
import { stylesheet } from './MatchOption.styles';
import type { MatchOptionProps } from './MatchOption.types';

export const MatchOption = memo(
  ({ item, even, selected, onClick }: MatchOptionProps) => {
    const styles = useStyles(stylesheet);

    return (
      <div
        css={[styles.option, even && styles.even, selected && styles.selected]}
        data-id={item.id}
        onClick={onClick}
      >
        <span>{item.name}</span>
        <span css={styles.details}>
          {item.amount} шт · {item.price.toFixed(2)}
        </span>
      </div>
    );
  },
);

MatchOption.displayName = 'MatchOption';
