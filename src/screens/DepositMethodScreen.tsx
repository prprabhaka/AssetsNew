/**
 * Deposit Method – prove yourself for access, link assets or cards.
 * Launched after Verification Continue.
 */
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  ImageBackground,
} from 'react-native';
import {Strings, Colors, Icons, FontFamily, FontSize} from '../common';

const gradientBg = require('../common/assets/images/gradient_bg.png');

const BANK_LOGO_SIZE = 25;
const LOGO_OVERLAP = 10;

type DepositMethodScreenProps = {
  onBack: () => void;
  onSelectOption?: (option: string) => void;
};

export default function DepositMethodScreen({
  onBack,
  onSelectOption,
}: DepositMethodScreenProps): React.JSX.Element {
  return (
    <ImageBackground source={gradientBg} style={styles.bgImage} resizeMode="cover">
      <View style={styles.container}>
        <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          hitSlop={{top: 12, bottom: 12, left: 12, right: 12}}
          activeOpacity={0.7}>
          <Icons.ChevronLeft width={24} height={24} color={Colors.white} />
        </TouchableOpacity>

        <View style={styles.stepAndTitleSection}>
          <View style={styles.stepIndicators}>
            <Icons.StepIndicatorActive width={113} height={81} />
          </View>
          <Text style={styles.eyebrow}>{Strings.proveYourselfForAccess}</Text>
        <Text style={styles.title}>{Strings.linkAssetsOrCard}</Text>
        </View>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => onSelectOption?.('centurion')}>
          <View style={styles.cardLogosOverlap}>
            <View style={styles.logoCircleWrap}>
              <Icons.Centurion1 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
            <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
              <Icons.Centurion2 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
          </View>
          <Text style={styles.cardTitle}>{Strings.connectCenturionOrPalladium}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => onSelectOption?.('bank')}>
          <View style={styles.cardLogosOverlap}>
            <View style={styles.logoCircleWrap}>
              <Icons.Bank1 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
            <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
              <Icons.Bank2 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
            <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
              <Icons.Bank3 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
          </View>
          <Text style={styles.cardTitle}>{Strings.connectBankAccounts}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => onSelectOption?.('brokerage')}>
          <View style={styles.cardLogosOverlap}>
            <View style={styles.logoCircleWrap}>
              <Icons.Brokerage1 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
            <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
              <Icons.Brokerage2 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
            <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
              <Icons.Brokerage3 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
          </View>
          <Text style={styles.cardTitle}>{Strings.connectBrokerageAccounts}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => onSelectOption?.('crypto')}>
          <View style={styles.cardLogosOverlap}>
            <View style={styles.logoCircleWrap}>
              <Icons.Crypto1 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
            <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
              <Icons.Crypto2 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
            <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
              <Icons.Crypto3 width={BANK_LOGO_SIZE} height={BANK_LOGO_SIZE} />
            </View>
          </View>
          <Text style={styles.cardTitle}>{Strings.addCryptoWallets}</Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>{Strings.plaidDisclaimer}</Text>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
    paddingBottom: 40,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  stepAndTitleSection: {
    marginLeft: 0,
    marginRight: 0,
    marginTop: 30,
    marginBottom: 40,
  },
  stepIndicators: {
    flexDirection: 'row',
    marginLeft: 0,
    marginRight: 276,
    marginBottom: 45,
  },
  eyebrow: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.white,
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: 24,
    color: Colors.white,
    lineHeight: 30,
    marginBottom: 24,
  },
  card: {
    backgroundColor: 'transparent',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    justifyContent: 'center',
    height: 79,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  cardLogosOverlap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    marginLeft: 4,
  },
  logoCircleWrap: {
    borderRadius: 999,
    overflow: 'hidden',
  },
  logoOverlap: {
    marginLeft: -LOGO_OVERLAP,
  },
  cardTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.white,
  },
  disclaimer: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    lineHeight: 16,
    marginTop: 8,
  },
});
