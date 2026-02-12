/**
 * Common styles - dark theme, match design screenshot.
 */

import {StyleSheet, Platform} from 'react-native';
import {Colors} from './colors';
import {FontFamily, FontSize, LineHeight} from './fonts';

export const CommonStyles = StyleSheet.create({
  flex1: {flex: 1},
  flexRow: {flexDirection: 'row'},
  flexRowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {alignItems: 'center', justifyContent: 'center'},
  alignCenter: {alignItems: 'center'},
  justifyBetween: {justifyContent: 'space-between'},
  justifyEnd: {justifyContent: 'flex-end'},

  padding: {padding: 16},
  paddingHorizontal: {paddingHorizontal: 16},
  paddingVertical: {paddingVertical: 16},
  margin: {margin: 16},

  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: Platform.OS === 'ios' ? 44 : 24,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
  },

  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xxl,
    color: Colors.textColor,
  },
  body: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textColor,
  },
  caption: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },

  // ----- Accounts screen (dark theme) -----
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  headerPortfolioText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.sm,
    color: Colors.textColor,
    letterSpacing: 1,
  },
  leaderboardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.leaderboardButtonTextBg,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  leaderboardButtonText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.sm,
    color: Colors.leaderboardButtonText,
    letterSpacing: 1,
    marginLeft: 8,
  },
  sectionLine: {
    height: 1,
    backgroundColor: Colors.cardBorder,
    marginBottom: 30,
  },
  sectionLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
    color: Colors.textColor,
    letterSpacing: 1,
    paddingHorizontal: 20,
    paddingBottom: 6,
  },
  screenHeading: {
    fontFamily: FontFamily.interDisplayMedium,
    fontSize: FontSize.xxl,
    color: Colors.textColor,
    paddingHorizontal: 20,
    paddingBottom: 20,
    lineHeight: 24 * LineHeight.normal,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 16,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  accountIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    marginRight: 1.5,
  },
  accountNameMask: {
    flex: 1,
    fontFamily: FontFamily.interDisplayRegular,
    fontSize: 14,
    color: Colors.accountText,
    textAlign: 'left',
    alignSelf: 'center',
  },
  accountBalance: {
    fontFamily: FontFamily.interDisplayRegular,
    fontSize: 14,
    color: Colors.accountText,
    marginRight: 8,
  },
  buttonAddAccount: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    backgroundColor: Colors.buttonAddAccount,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  buttonAddAccountText: {
    flex: 1,
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.buttonAddAccountText,
    letterSpacing: 0.5,
  },
  assetsSection: {
    height: 201.62,
    marginHorizontal: 30,
    marginBottom: 24,
  },
  buttonUploadAssets: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    backgroundColor: Colors.buttonUploadAssets,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 16,
  },
  buttonUploadAssetsText: {
    flex: 1,
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.buttonUploadAssetsText,
    letterSpacing: 0.5,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: Colors.tabBarBorder,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 10 : 10,
    backgroundColor: Colors.tabBarBg,
  },
  tabItem: {
    alignItems: 'center',
    minWidth: 64,
  },
  tabLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.tabBar,
    color: Colors.tabInactive,
    marginTop: 4,
  },
  tabLabelActive: {
    color: Colors.tabActive,
    fontFamily: FontFamily.semiBold,
  },
});

export default CommonStyles;
