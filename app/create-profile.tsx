import CreateProfileScreen from '../src/screens/CreateProfileScreen';
import { router } from 'expo-router';

export default function Claimusername() {
  return (
    <CreateProfileScreen
      onContinue={() => router.push('/enter-our-world')}
    />
  );
}
