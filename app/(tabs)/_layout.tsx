import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="AccountsScreen" options={{ title: 'Accounts' }} />
    </Tabs>
  );
}