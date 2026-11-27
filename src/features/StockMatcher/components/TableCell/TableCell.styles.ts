import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(({ spacing }) => ({
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    padding: `${spacing.sm} ${spacing.md}`,
    alignItems: 'center',
    height: '100%',
    minWidth: 0,
    overflow: 'hidden',
    wordBreak: 'break-word',
  },
}));
