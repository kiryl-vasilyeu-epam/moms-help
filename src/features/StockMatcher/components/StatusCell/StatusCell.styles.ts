import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(
  ({ colors, fontSizes, radii, spacing, transitions }) => ({
    status: {
      display: 'flex',
      flex: 1,
      justifyContent: 'center',
    },
    exact: { color: colors.matchExact },
    fuzzy: { color: colors.matchFuzzy },
    manual: { color: colors.matchManual },
    none: { color: colors.matchNone },
    confirmButton: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
      padding: spacing.xs,
      border: `2px dashed ${colors.matchFuzzy}`,
      borderRadius: radii.base,
      background: 'transparent',
      color: colors.matchFuzzy,
      fontSize: fontSizes.sm,
      fontWeight: 'bold',
      whiteSpace: 'nowrap',
      cursor: 'pointer',
      transition: `all ${transitions.fast}`,
      '& .confirm-icon': { display: 'none' },
      '&:hover': {
        borderStyle: 'solid',
        borderColor: colors.matchExact,
        color: colors.matchExact,
        background: colors.backgroundBlueHover,
      },
      '&:hover .confirm-icon': { display: 'flex' },
      '&:hover .check-icon': { display: 'none' },
    },
    confirmVariants: {
      borderColor: colors.matchVariants,
      color: colors.matchVariants,
    },
    icon: {
      display: 'flex',
    },
  }),
);
