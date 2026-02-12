/**
 * Login or Sign Up – enter email, agree to terms, continue.
 * Launched from Welcome "Continue with Email".
 */
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {Strings, Colors, Icons, FontFamily, FontSize} from '../common';

type LoginOrSignUpScreenProps = {
  onBack: () => void;
  onContinue: () => void;
};

const TERMS_URL = 'https://example.com/terms';
const PRIVACY_URL = 'https://example.com/privacy';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export default function LoginOrSignUpScreen({
  onBack,
  onContinue,
}: LoginOrSignUpScreenProps): React.JSX.Element {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);

  const emailValid = isValidEmail(email);
  const isFormValid = emailValid && agreed;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          hitSlop={{top: 12, bottom: 12, left: 12, right: 12}}
          activeOpacity={0.7}>
          <Icons.ChevronLeft width={24} height={24} color={Colors.white} />
        </TouchableOpacity>

        <Text style={styles.eyebrow}>{Strings.loginOrSignUp}</Text>
        <Text style={styles.title}>{Strings.enterEmailAddress}</Text>

        <TextInput
          style={styles.input}
          placeholder={Strings.emailPlaceholder}
          placeholderTextColor={Colors.textMuted}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </ScrollView>

      <View style={styles.buttonFooter}>
        <View style={styles.legalRow}>
          <TouchableOpacity
            style={styles.checkboxWrap}
            onPress={() => setAgreed(!agreed)}
            activeOpacity={0.7}
          >
            <View style={styles.checkboxCircle}>
              <Svg
                width={22}
                height={22}
                viewBox="0 0 22 22"
                style={styles.checkboxDashedSvg}
              >
                <Circle
                  cx="11"
                  cy="11"
                  r="9"
                  fill="none"
                  stroke={Colors.textMuted}
                  strokeWidth={1.5}
                  strokeDasharray="2.5 3"
                  strokeLinecap="round"
                />
              </Svg>
              {agreed && <View style={styles.checkboxInner} />}
            </View>
          </TouchableOpacity>
          <Text style={styles.legalText}>
            I agree to the{' '}
            <Text
              style={styles.link}
              onPress={() => Linking.openURL(TERMS_URL)}>
              {Strings.termsOfService}
            </Text>
            {' & '}
            <Text
              style={styles.link}
              onPress={() => Linking.openURL(PRIVACY_URL)}>
              {Strings.privacyPolicy}
            </Text>
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.continueButton,
            isFormValid && styles.continueButtonEnabled,
          ]}
          activeOpacity={0.4}
          disabled={!isFormValid}
          onPress={onContinue}>
          <Text
            style={[
              styles.continueButtonText,
              isFormValid && styles.continueButtonTextEnabled,
            ]}>
            {Strings.continue}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
    paddingBottom: 24,
  },
  buttonFooter: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    backgroundColor: Colors.black,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 32,
  },
  eyebrow: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: 28,
    color: Colors.white,
    lineHeight: 34,
    marginBottom: 24,
  },
  input: {
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: FontSize.base,
    color: Colors.white,
    marginBottom: 32,
  },
  legalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  checkboxWrap: {
    marginLeft: 31.5,
    marginTop: 2,
  },
  checkboxCircle: {
    width: 22,
    height: 22,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  checkboxDashedSvg: {
    position: 'absolute',
    left: 0,
    top: 0,
    opacity: 0.9,
  },
  checkboxInner: {
    position: 'absolute',
    left: 4,
    top: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.white,
  },
  legalText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginLeft: 8,
  },
  link: {
    textDecorationLine: 'underline',
    color: Colors.textSecondary,
  },
  continueButton: {
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonEnabled: {
    backgroundColor: Colors.white,
  },
  continueButtonText: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.sm,
    color: Colors.white,
    letterSpacing: 0.5,
  },
  continueButtonTextEnabled: {
    color: Colors.black,
  },
});
