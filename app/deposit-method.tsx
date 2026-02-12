import DepositMethodScreen from '../src/screens/DepositMethodScreen';
import { router } from 'expo-router';

export default function Depositmethod() {
  return (
    <DepositMethodScreen
      onBack={() => router.back()}
      onSelectOption={(option) => router.push('/plaid-connect')}
    />
  );
}