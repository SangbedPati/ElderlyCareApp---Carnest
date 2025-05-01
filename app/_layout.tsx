import { useEffect } from 'react';
import { Stack } from 'expo-router';
import {useAuth} from '@/shared-components/contexts/AuthContext'; // Updated import

export default function RootLayout() {
  const { user } = useAuth();

  return (
    <Stack>
      {!user ? (
        <Stack.Screen 
          name="(auth)" 
          options={{ headerShown: false }}
        />
      ) : (
        <Stack.Screen 
          name={user.role === 'caregiver' ? "(caregiver)" : "(elderly)"}
          options={{ headerShown: false }}
        />
      )}
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}