import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LoginScreen } from './login';
import { RegisterScreen } from './register';

export default function AuthScreen() {
  const [isLoginMode, setIsLoginMode] = useState(true);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {isLoginMode ? (
        <LoginScreen onToggleMode={() => setIsLoginMode(false)} />
      ) : (
        <RegisterScreen onToggleMode={() => setIsLoginMode(true)} />
      )}
    </SafeAreaView>
  );
}
