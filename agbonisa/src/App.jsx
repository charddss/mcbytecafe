import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import CoffeeShopScreen from './components/CoffeeShopScreen';

function App() {
  const [screen, setScreen] = useState('loading');

  return (
    <>
      {screen === 'loading' && (
        <LoadingScreen onGetStarted={() => setScreen('login')} />
      )}

      {screen === 'login' && (
        <LoginScreen
          onSignUp={() => setScreen('register')}
          onLoginSuccess={() => setScreen('home')}
        />
      )}

      {screen === 'register' && (
        <RegisterScreen
          onLogin={() => setScreen('login')}
          onRegisterSuccess={() => setScreen('home')}
        />
      )}

      {screen === 'home' && <CoffeeShopScreen />}
    </>
  );
}

export default App;
