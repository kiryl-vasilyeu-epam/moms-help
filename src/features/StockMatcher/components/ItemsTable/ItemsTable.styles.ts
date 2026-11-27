import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(({ colors }) => ({
  rowFuzzy: {
    borderTop: `3px solid ${colors.matchFuzzy}`,
    borderBottom: `3px solid ${colors.matchFuzzy}`,
  },
  rowVariants: {
    borderTop: `3px solid ${colors.matchVariants}`,
    borderBottom: `3px solid ${colors.matchVariants}`,
  },
  rowManual: {
    borderTop: `3px solid ${colors.matchManual}`,
    borderBottom: `3px solid ${colors.matchManual}`,
  },
  rowUnmatched: {
    borderTop: `3px solid ${colors.matchNone}`,
    borderBottom: `3px solid ${colors.matchNone}`,
  },
}));
