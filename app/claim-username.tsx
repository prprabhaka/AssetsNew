import ClaimUsernameScreen from '../src/screens/ClaimUsernameScreen';
import { router } from 'expo-router';

export default function Claimusername() {
  return (
    <ClaimUsernameScreen
      onContinue={() => router.push('/create-profile')}
    />
  );
}
