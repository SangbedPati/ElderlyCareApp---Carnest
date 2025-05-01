import { Tabs } from 'expo-router';

export default function ElderlyTabs() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#3498db', headerShown: false }}>
      <Tabs.Screen 
        name="my-reminders" 
        options={{ title: 'My Reminders' }}
      />
      <Tabs.Screen 
        name="caregiver-profile" 
        options={{ title: 'Caregiver' }}
      />
      <Tabs.Screen 
        name="emergency" 
        options={{ title: 'Emergency' }}
      />
    </Tabs>
  );
}