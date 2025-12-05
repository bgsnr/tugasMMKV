import { AuthProvider, useAuth } from '@/context/AuthContext';
import { Stack } from "expo-router";
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function RootLayoutNav() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="(app)" options={{ headerTitle: 'Home' }} />
          <Stack.Screen name="profile" options={{ headerTitle: 'Profile' }} />
        </>
      ) : (
        <Stack.Screen name="(auth)" options={{ headerTitle: 'Authentication' }} />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
