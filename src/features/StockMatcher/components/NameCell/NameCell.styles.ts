import { createStyleSheet } from '@utils';

export const stylesheet = createStyleSheet(() => ({
  name: {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 4,
    overflow: 'hidden',
  },
}));
