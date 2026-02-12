/**
 * Common font family and sizes - use for consistent typography on iOS and Android.
 */

export const FontFamily = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
  // Fragment Mono – add FragmentMono-Regular.ttf to src/common/assets/fonts/ then rebuild
  fragmentMonoRegular: 'FragmentMono-Regular',
  // Inter Display – add InterDisplay-Medium.ttf to src/common/assets/fonts/ then rebuild
  interDisplayMedium: 'InterDisplay-Medium', 
  interDisplayRegular: 'InterDisplay-Regular',
  interDisplaySemiBold: 'InterDisplay-SemiBold',
  interDisplayBold: 'InterDisplay-Bold',
};

export const FontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  // Accounts screen – header & nav
  screenTitle: 28,
  topNav: 12,
  tabBar: 10,
};

export const LineHeight = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
};

export default { FontFamily, FontSize, LineHeight };
