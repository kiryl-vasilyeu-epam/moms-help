import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(
  ({ spacing, colors, fontSizes }) => ({
    option: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      padding: spacing.sm,
      cursor: 'pointer',
      borderBottom: `1px solid ${colors.borderDark}`,
      '&:hover': {
        background: colors.infoLight,
      },
    },
    even: {
      background: colors.backgroundEven,
    },
    selected: {
      fontWeight: 'bold',
      borderLeft: `4px solid ${colors.matchManual}`,
    },
    details: {
      fontSize: fontSizes.sm,
      color: colors.textSecondary,
    },
  }),
);
