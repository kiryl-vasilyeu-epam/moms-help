import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(
  ({ colors, fontSizes, radii, spacing }) => ({
    container: {
      flex: 1,
      display: 'flex',
      flexDirection: 'row',
      padding: `${spacing.sm} ${spacing.md}`,
      alignItems: 'center',
      height: '100%',
    },
    highlighted: {
      padding: `${spacing.xs} ${spacing.sm}`,
      borderRadius: radii.base,
      background: colors.warningLight,
      border: `2px solid ${colors.warningDark}`,
      fontWeight: 'bold',
    },
    muted: {
      color: colors.textSecondary,
    },
    status: {
      display: 'flex',
      flex: 1,
      justifyContent: 'center',
      fontSize: fontSizes.xl,
    },
    exact: { color: colors.matchExact },
    fuzzy: { color: colors.matchFuzzy },
    manual: { color: colors.matchManual },
    none: { color: colors.matchNone },
  }),
);
