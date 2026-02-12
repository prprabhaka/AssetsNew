import EnterOurWorldScreen from '../src/screens/EnterOurWorldScreen';
import { router } from 'expo-router';

export default function ourWorld() {
  return (
    <EnterOurWorldScreen
      onContinue={() => router.push('/accounts')}
    />
  );
}
