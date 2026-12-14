import { useWindowDimensions } from 'react-native';

import { layout } from '../theme';

/** 1 column on phones, 2 on tablets / landscape, 3 on large screens. */
export const useGridColumns = () => {
  const { width } = useWindowDimensions();
  if (width >= layout.breakpoints.desktop) return 3;
  if (width >= layout.breakpoints.tablet) return 2;
  return 1;
};
