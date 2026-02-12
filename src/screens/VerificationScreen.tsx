/**
 * Verification – 6-digit code entry, resend link, continue.
 * Launched after Login/Sign up Continue.
 */
import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import {Strings, Colors, Icons, FontFamily, FontSize} from '../common';

const CODE_LENGTH = 6;
const VALID_OTP = '123456';

type VerificationScreenProps = {
  onBack: () => void;
  onContinue: () => void;
};

export default function VerificationScreen({
  onBack,
  onContinue,
}: VerificationScreenProps): React.JSX.Element {
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(''));
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const codeString = code.join('');
  const isOtpValid = codeString.length === CODE_LENGTH && codeString === VALID_OTP;
  const showOtpError =
    codeString.length === CODE_LENGTH && codeString !== VALID_OTP;

  useEffect(() => {
    if (!showOtpError) return;
    const timer = setTimeout(() => {
      setCode(Array(CODE_LENGTH).fill(''));
      setTimeout(() => inputRefs.current[0]?.focus(), 0);
    }, 2000);
    return () => clearTimeout(timer);
  }, [showOtpError]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      const digits = value.replace(/\D/g, '').slice(0, CODE_LENGTH).split('');
      const next = [...code];
      digits.forEach((d, i) => {
        if (index + i < CODE_LENGTH) next[index + i] = d;
      });
      setCode(next);
      const nextIndex = Math.min(index + digits.length, CODE_LENGTH - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }
    const digit = value.replace(/\D/g, '');
    const next = [...code];
    next[index] = digit;
    setCode(next);
    if (digit && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    index: number,
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
  ) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    // TODO: trigger resend API
  };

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

        <Text style={styles.eyebrow}>{Strings.verification}</Text>
        <Text style={styles.title}>{Strings.checkEmailForCode}</Text>

        <View style={styles.codeRow}>
          {Array.from({length: CODE_LENGTH}, (_, i) => (
            <TextInput
              key={i}
              ref={el => {
                inputRefs.current[i] = el;
              }}
              style={[
                styles.codeInput,
                showOtpError && styles.codeInputError,
              ]}
              value={code[i]}
              onChangeText={v => handleChange(i, v)}
              onKeyPress={e => handleKeyPress(i, e)}
              keyboardType="number-pad"
              maxLength={CODE_LENGTH}
              selectTextOnFocus
              placeholder=""
            />
          ))}
        </View>

        {showOtpError && (
          <Text style={styles.otpErrorText}>{Strings.invalidOtp}</Text>
        )}

        <View style={styles.resendRow}>
          <Text style={styles.resendLabel}>{Strings.didntReceiveCode}</Text>
          <TouchableOpacity onPress={handleResend} activeOpacity={0.7}>
            <Text style={styles.resendLink}>{Strings.resend}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.buttonFooter}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            isOtpValid && styles.continueButtonEnabled,
          ]}
          activeOpacity={0.4}
          disabled={!isOtpValid}
          onPress={onContinue}>
          <Text
            style={[
              styles.continueButtonText,
              isOtpValid && styles.continueButtonTextEnabled,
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
    marginBottom: 32,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    gap: 8,
  },
  codeInput: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 48,
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: Colors.white,
    textAlign: 'center',
    padding: 0,
  },
  codeInputError: {
    borderColor: Colors.error,
    borderWidth: 1.5,
  },
  otpErrorText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.error,
    marginBottom: 24,
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  resendLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.white,
  },
  resendLink: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textSecondary,
    textDecorationLine: 'underline',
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
    color: Colors.textSecondary,
    letterSpacing: 0.5,
  },
  continueButtonTextEnabled: {
    color: Colors.black,
  },
});
