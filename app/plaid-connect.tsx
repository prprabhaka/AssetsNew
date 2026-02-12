import PlaidConnectFlowScreen from '../src/screens/PlaidConnectFlowScreen';
import { router } from 'expo-router';

export default function PlaidConnect() {
  return (
    <PlaidConnectFlowScreen
      onDismiss={() => router.push('/prove-yourself')}
    />
  );
}
