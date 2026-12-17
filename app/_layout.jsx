import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerShadowVisible: true,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Arıza Takip' }} />
      <Stack.Screen name="tickets" options={{ title: 'Arıza Listesi' }} />
      <Stack.Screen name="new-ticket" options={{ title: 'Yeni Arıza' }} />
      <Stack.Screen name="ariza/[id]" options={{ title: 'Arıza Detayı' }} />
    </Stack>
  );
}