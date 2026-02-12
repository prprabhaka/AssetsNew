import VerificationScreen from '../src/screens/VerificationScreen';
import { router } from 'expo-router';

export default function Verification() {
  return (
    <VerificationScreen
      onBack={() => router.back()}
      onContinue={() => router.push('/deposit-method')}
    />
  );
}