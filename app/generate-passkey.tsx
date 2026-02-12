import GeneratePasskeyScreen from '../src/screens/GeneratePasskeyScreen';
import { router } from 'expo-router';

export default function GeneratePasskey() {
  return (
    <GeneratePasskeyScreen
      onBack={() => router.back()}
      onGenerateKey={() => router.replace('/claim-username')}
    />
  );
}
