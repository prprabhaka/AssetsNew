/**
 * Generate device passkey – secured by Face ID, stored locally.
 * Shown after Swipe to Unlock on Prove Yourself screen.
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

type GeneratePasskeyScreenProps = {
  onBack: () => void;
  onGenerateKey?: () => void;
};

export default function GeneratePasskeyScreen({
  onBack,
  onGenerateKey,
}: GeneratePasskeyScreenProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        hitSlop={{top: 12, bottom: 12, left: 12, right: 12}}
        activeOpacity={0.7}>
        <Icons.ChevronLeft width={24} height={24} color={Colors.white} />
      </TouchableOpacity>

      <Text style={styles.eyebrow}>{Strings.securedByFaceId}</Text>
      <Text style={styles.title}>{Strings.generateDevicePasskey}</Text>
      <Text style={styles.subtitle}>{Strings.passkeySubtitle}</Text>

      <View style={styles.graphicPlaceholder}>
        <Icons.PasskeyGraphic/>
      </View>

      <TouchableOpacity
          style={styles.generateButton}
          activeOpacity={0.85}
          onPress={() => onGenerateKey?.()}>
          <Icons.FaceId width={20} height={20} color={Colors.black} />
          <Text style={styles.generateButtonText}>{Strings.generateDeviceKey}</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 24,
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
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.white,
    lineHeight: 22,
    marginBottom: 32,
  },
  graphicPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width:342, 
    height:492.3,
    marginBottom: 0,
  },
  bottomSection: {
    paddingBottom: 30,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 50,
  },
  generateButtonIconWrap: {
    marginLeft: 24,
    width: 20,
    height: 20,
  },
  generateButtonText: {
    fontFamily: FontFamily.fragmentMonoRegular,
    fontSize: FontSize.md,
    color: Colors.black,
    letterSpacing: 0.5,
    textAlign: 'left',
    marginLeft: 48,
  },
});
