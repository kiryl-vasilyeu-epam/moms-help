import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(
  ({ spacing, fontSizes, colors }) => ({
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.sm,
      width: '480px',
    },
    header: {
      display: 'flex',
      gap: spacing.xs,
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    itemName: {
      fontSize: fontSizes.sm,
      color: colors.textSecondary,
    },
    list: {
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '360px',
      overflowY: 'auto',
    },
    empty: {
      padding: spacing.sm,
      color: colors.textSecondary,
    },
    sectionTitle: {
      padding: `${spacing.xs} ${spacing.sm}`,
      fontSize: fontSizes.sm,
      fontWeight: 'bold',
      color: colors.textSecondary,
    },
  }),
);
