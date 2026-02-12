import LoginOrSignUpScreen from '../src/screens/LoginOrSignUpScreen';
import { router } from 'expo-router';

export default function Login() {
  return (
    <LoginOrSignUpScreen
      onBack={() => router.back()}
      onContinue={() => router.push('/verification')}
    />
  );
}