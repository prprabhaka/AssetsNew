import ProveYourselfAccessScreen from '../src/screens/ProveYourselfAccessScreen';
import { router } from 'expo-router';

export default function ProveYourself() {
    return (
    <ProveYourselfAccessScreen
      onBack={() => router.back()}
      onUnlock={() => router.replace('/generate-passkey')}
    />
  );
}