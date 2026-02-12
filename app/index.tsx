import WelcomeScreen from '../src/screens/WelcomeScreen';
import { router } from 'expo-router';

export default function Index() {
  return (
    <WelcomeScreen
      onContinueApple={() => router.push('/login')}
      onContinueEmail={() => router.push('/login')}
    />
  );
}