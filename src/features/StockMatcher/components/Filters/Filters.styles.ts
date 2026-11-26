import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(({ spacing }) => ({
  filterButtons: {
    display: 'flex',
    gap: spacing.xs,
    flexWrap: 'wrap',
    alignItems: 'center',
  },
}));
