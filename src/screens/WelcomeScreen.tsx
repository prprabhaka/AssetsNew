/**
 * Welcome / onboarding – dark halftone background, tagline, Continue with Apple / Email.
 */
import React from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import {Strings, Colors, Icons, FontFamily, FontSize} from '../common';

const welcomeBg = require('../common/assets/images/welcome_bg.png');
const splashIcon = require('../common/assets/images/splash_icon.png');

type WelcomeScreenProps = {
  onContinueApple: () => void;
  onContinueEmail: () => void;
};

export default function WelcomeScreen({
  onContinueApple,
  onContinueEmail,
}: WelcomeScreenProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={welcomeBg}
        style={styles.background}
        resizeMode="cover">
        {/* Dark overlay so only our UI shows (background image may contain duplicate text) */}
        <View style={styles.overlay} />
        <View style={styles.inner}>
          <View style={styles.header}>
            <Image source={splashIcon} style={styles.logoIcon} resizeMode="contain" />
            <Text style={styles.logoText}>{Strings.appName}</Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.eyebrow}>{Strings.unlockAssetsWorld}</Text>
            <Text style={styles.tagline}>{Strings.welcomeTagline}</Text>
          </View>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={styles.buttonApple}
              activeOpacity={0.85}
              onPress={onContinueApple}>
              <Icons.Apple width={20} height={20} color="#000000" style={styles.appleIcon} />
              <Text style={styles.buttonAppleText}>{Strings.continueWithApple}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonEmail}
              activeOpacity={0.85}
              onPress={onContinueEmail}>
              <Icons.Envelope width={20} height={20} color={Colors.white} />
              <Text style={styles.buttonEmailText}>{Strings.continueWithEmail}</Text>
            </TouchableOpacity>
          </View>

          {Platform.OS === 'ios' && <View style={styles.homeIndicator} />}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.75)',
  },
  inner: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 28,
    height: 28,
  },
  logoText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.lg,
    color: Colors.white,
    marginLeft: 10,
  },
  content: {
    marginTop: 400,
    marginBottom: 24,
  },
  eyebrow: {
    fontFamily: FontFamily.fragmentMonoRegular,
    fontSize: FontSize.md,
    color: Colors.white,
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  tagline: {
    fontFamily: FontFamily.interDisplayMedium,
    fontSize: FontSize.xxl,
    color: Colors.white,
    lineHeight: 34,
    maxWidth: 280,
  },
  buttons: {
    gap: 14,
    marginBottom: 30,
  },
  appleIcon: {
    marginLeft: 0,
  },
  buttonApple: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 51,
  },
  buttonAppleText: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.sm,
    color: '#000000',
    letterSpacing: 0.5,
  },
  buttonEmail: {
    flexDirection: 'row',
    backgroundColor: '#000000',
    borderWidth: 1,
    borderColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 51,
  },
  buttonEmailText: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.sm,
    color: Colors.white,
    letterSpacing: 0.5,
  },
  homeIndicator: {
    alignSelf: 'center',
    width: 134,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginTop: 8,
  },
});
