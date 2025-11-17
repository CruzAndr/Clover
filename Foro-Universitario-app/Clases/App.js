import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import TiendasScreen from './screens/TiendasScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Verifica si hay sesión guardada
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem('userToken');
      setIsAuthenticated(!!token);
    };
    checkAuth();
  }, []);

  const handleLogin = async () => {
    // Guarda la sesión al iniciar
    await AsyncStorage.setItem('userToken', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    // Elimina la sesión al cerrar
    await AsyncStorage.removeItem('userToken');
    setIsAuthenticated(false);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <Stack.Screen 
            name="Login"
            options={{ headerShown: false }}
          >
            {props => <LoginScreen {...props} onLogin={handleLogin} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen 
              name="Home"
              options={{ headerShown: false }}
            >
              {props => <HomeScreen {...props} onLogout={handleLogout} />}
            </Stack.Screen>
            <Stack.Screen 
              name="TiendasScreen"
              options={{ headerShown: false }}
              component={TiendasScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}