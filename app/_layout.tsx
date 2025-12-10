import { AuthProvider, useAuth } from '@/context/AuthContext';
import { Stack, useRouter } from "expo-router";
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function RootLayoutNav() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  console.log('[Layout] Auth state - Loading:', loading, 'Authenticated:', isAuthenticated);

  useEffect(() => {
    if (!loading) {
      if (isAuthenticated) {
        console.log('[Layout] Navigating to (app)');
        router.replace('(app)' as any);
      } else {
        console.log('[Layout] Navigating to (auth)');
        router.replace('(auth)' as any);
      }
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(app)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="profile" />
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
