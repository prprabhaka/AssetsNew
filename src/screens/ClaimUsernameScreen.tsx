/**
 * Claim your username – welcome to the table.
 * Shown after Generate device key. Header: Boardroom logo + BOARDROOM, then claim form and tab bar.
 */
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Keyboard,
  KeyboardAvoidingView,
} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {
  Strings,
  Colors,
  Icons,
  FontFamily,
  FontSize,
  CommonStyles,
} from '../common';
import BottomTabBar from '../components/BottomTabBar';

type ClaimUsernameScreenProps = {
  onContinue: (username: string) => void;
};

export default function ClaimUsernameScreen({
  onContinue,
}: ClaimUsernameScreenProps): React.JSX.Element {
  const [username, setUsername] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const isTwoCharError = username.trim().length === 2;
  const isSuccess = username.trim().length > 0 && !isTwoCharError;
  const isFormValid = isSuccess;

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const showSub = Keyboard.addListener(showEvent, () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
      <View style={styles.headerRow}>
        <View style={CommonStyles.headerLeft}>
          <Icons.Vector width={22} height={22} color={Colors.text} />
          <Text style={[CommonStyles.headerPortfolioText, styles.headerSpacing]}>
            {Strings.boardroom.toUpperCase()}
          </Text>
        </View>
      </View>
      <View style={CommonStyles.sectionLine} />

      <View style={styles.content}>
        <Text style={styles.eyebrow}>{Strings.welcomeToTheTable}</Text>
        <Text style={styles.title}>{Strings.claimYourUsername}</Text>

        <View style={[styles.inputRow, isTwoCharError && styles.inputRowError]}>
          <Text style={styles.inputPrefix}>@</Text>
          <TextInput
            style={styles.input}
            placeholder={Strings.usernamePlaceholder}
            placeholderTextColor={Colors.textMuted}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <View style={styles.inputSuffixCircle}>
            <Svg
              width={24}
              height={24}
              viewBox="0 0 24 24"
              style={styles.dashedCircleSvg}
            >
              <Circle
                cx="12"
                cy="12"
                r="10"
                fill="none"
                stroke={Colors.textMuted}
                strokeWidth={2}
                strokeDasharray="3 4"
                strokeLinecap="round"
              />
            </Svg>
            {isTwoCharError && (
              <View style={[styles.innerCircle, styles.innerCircleError]}>
                <Text style={styles.innerCircleIcon}>×</Text>
              </View>
            )}
            {isSuccess && (
              <View style={[styles.innerCircle, styles.innerCircleSuccess]}>
                <Text style={styles.innerCircleIcon}>✓</Text>
              </View>
            )}
          </View>
        </View>
        {isTwoCharError && (
          <View style={styles.twoCharMessageRow}>
            <Text style={styles.twoCharMessage}>
              {Strings.twoCharNameMessage}
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {}}>
              <Text style={styles.linkAccounts}>{Strings.linkAccounts}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View
        style={[
          styles.buttonAboveTabBar,
          keyboardVisible && styles.buttonAboveKeyboard,
        ]}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            isFormValid && styles.continueButtonEnabled,
          ]}
          activeOpacity={0.85}
          disabled={!isFormValid}
          onPress={() => isFormValid && onContinue(username.trim())}>
          <Text
            style={[
              styles.continueButtonText,
              isFormValid && styles.continueButtonTextEnabled,
            ]}>
            {Strings.continue}
          </Text>
        </TouchableOpacity>
      </View>

      {!keyboardVisible && <BottomTabBar activeTab="boardroom" />}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 64 : 24,
    paddingBottom: 16,
  },
  headerSpacing: {
    marginLeft: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  inputRowError: {
    marginBottom: 12,
  },
  inputPrefix: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textMuted,
    marginRight: 4,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: FontSize.base,
    color: Colors.white,
    fontFamily: FontFamily.regular,
  },
  inputSuffixCircle: {
    width: 24,
    height: 24,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dashedCircleSvg: {
    position: 'absolute',
    left: 0,
    top: 0,
    opacity: 0.8,
  },
  innerCircle: {
    position: 'absolute',
    left: 4,
    top: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircleError: {
    backgroundColor: Colors.error,
  },
  innerCircleSuccess: {
    backgroundColor: Colors.success,
  },
  innerCircleIcon: {
    color: Colors.black,
    fontSize: 12,
    fontFamily: FontFamily.bold,
    lineHeight: 14,
  },
  twoCharMessageRow: {
    marginBottom: 32,
  },
  twoCharMessage: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.text,
    marginBottom: 4,
  },
  linkAccounts: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.success,
    textDecorationLine: 'underline',
  },
  buttonAboveTabBar: {
    paddingHorizontal: 24,
    marginBottom: 30,
  },
  buttonAboveKeyboard: {
    marginBottom: 0,
  },
  continueButton: {
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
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
