import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(
  ({ spacing, radii, colors, fontSizes }) => ({
    container: {
      flex: 1,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: spacing.xs,
      padding: spacing.sm,
      borderRadius: radii.base,
      border: '2px solid transparent',
      cursor: 'pointer',
      '&:hover': {
        background: colors.backgroundBlueHover,
      },
    },
    fuzzy: {
      border: `2px solid ${colors.warningDark}`,
      background: colors.warningLight,
      '&:hover': {
        background: colors.warningLightHover,
      },
    },
    manual: {
      border: `2px solid ${colors.matchManual}`,
    },
    none: {
      alignItems: 'center',
      border: `2px dashed ${colors.primary}`,
    },
    duplicate: {
      fontSize: fontSizes.sm,
      color: colors.matchManual,
      fontWeight: 'bold',
    },
  }),
);
