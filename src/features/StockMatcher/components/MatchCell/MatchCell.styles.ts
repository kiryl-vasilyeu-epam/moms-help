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
      minWidth: 0,
      maxHeight: '100%',
      overflow: 'hidden',
      padding: spacing.sm,
      borderRadius: radii.base,
      border: '2px solid transparent',
      cursor: 'pointer',
      '&:hover': {
        background: colors.backgroundBlueHover,
      },
    },
    needsCheck: {
      border: `2px solid ${colors.warningDark}`,
      background: colors.warningLight,
      '&:hover': {
        background: colors.warningLightHover,
      },
    },
    variants: {
      border: `2px solid ${colors.matchVariants}`,
      background: colors.matchVariantsLight,
      '&:hover': {
        background: colors.matchVariantsLightHover,
      },
    },
    variantsLabelTeal: {
      color: colors.matchVariants,
    },
    manual: {
      border: `2px solid ${colors.matchManual}`,
    },
    none: {
      alignItems: 'center',
      border: `2px dashed ${colors.primary}`,
    },
    name: {
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical',
      WebkitLineClamp: 2,
      overflow: 'hidden',
    },
    variantsLabel: {
      flexShrink: 0,
      fontSize: fontSizes.sm,
      color: colors.warningDark,
      fontWeight: 'bold',
    },
  }),
);
