/**
 * Enter our world – post profile, shows username and asset value.
 * Central focused content with blurred list rows above/below; continue button with green orb.
 */
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import {Strings, Colors, Icons, FontFamily, FontSize} from '../common';

type EnterOurWorldScreenProps = {
  username?: string;
  onContinue: () => void;
};

const BLUR_ROW_COUNT = 5;

function BlurredRows() {
  return (
    <View style={styles.blurredSection}>
      {Array.from({length: BLUR_ROW_COUNT}).map((_, i) => (
        <View key={i} style={styles.blurredRow}>
          <View style={[styles.blurredCircle, i % 3 === 0 && styles.blurredCirclePurple]} />
          <View style={styles.blurredBar} />
        </View>
      ))}
    </View>
  );
}

export default function EnterOurWorldScreen({
  username = '',
  onContinue,
}: EnterOurWorldScreenProps): React.JSX.Element {
  const displayName = username.trim() || 'there';

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.headerCenter}>
          <Icons.Sparkle width={18} height={18} color={Colors.text} />
          <Text style={[styles.assetsLabel, styles.headerSpacing]}>{Strings.assets}</Text>
          <View style={styles.boardroomPill}>
            <Text style={styles.boardroomPillText}>{Strings.boardroom.toUpperCase()}</Text>
          </View>
        </View>
      </View>

      <BlurredRows />

      <View style={styles.centralSection}>
        <View style={styles.headlineRow}>
          <Text style={styles.headline}>{Strings.enterOurWorld}, </Text>
          <Text style={styles.headlineName}>{displayName}</Text>
        </View>
        <Text style={styles.value}>{Strings.defaultAssetValue}</Text>
      </View>

      <BlurredRows />

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueButtonWrap}
          onPress={onContinue}
          activeOpacity={0.85}
        >
          <View style={styles.continueButtonTail} />
          <View style={styles.continueButton}>
            <View style={styles.greenOrb} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    paddingTop: Platform.OS === 'ios' ? 64 : 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerSpacing: {
    marginLeft: 8,
  },
  assetsLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.sm,
    color: Colors.text,
    letterSpacing: 1,
  },
  boardroomPill: {
    marginLeft: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.cardBg,
  },
  boardroomPillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.sm,
    color: Colors.text,
    letterSpacing: 1,
  },
  blurredSection: {
    paddingHorizontal: 20,
    opacity: 0.35,
  },
  blurredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  blurredCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.cardBg,
    marginRight: 12,
  },
  blurredCirclePurple: {
    backgroundColor: 'rgba(120, 80, 160, 0.6)',
  },
  blurredBar: {
    flex: 1,
    height: 24,
    borderRadius: 8,
    backgroundColor: Colors.cardBg,
  },
  centralSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  headlineRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 12,
  },
  headline: {
    fontFamily: FontFamily.bold,
    fontSize: 28,
    color: Colors.white,
  },
  headlineName: {
    fontFamily: FontFamily.regular,
    fontSize: 24,
    color: Colors.white,
  },
  value: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.lg,
    color: Colors.white,
    textAlign: 'center',
  },
  footer: {
    paddingBottom: Platform.OS === 'ios' ? 48 : 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonTail: {
    position: 'absolute',
    left: -6,
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderRightWidth: 10,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: Colors.white,
  },
  continueButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: Colors.white,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greenOrb: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.success,
  },
});
