import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { useAuthStore } from '../store/authStore'

const LoginScreen = require('../screens/LoginScreen').default
const HomeScreen = require('../screens/HomeScreen').default
const MoodSelectorScreen = require('../screens/MoodSelectorScreen').default

const Stack = createStackNavigator()

const AppNavigator = () => {
  const { isAuthenticated, moodSelected } = useAuthStore()

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
         
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : !moodSelected ? (
          <Stack.Screen name="MoodSelector" component={MoodSelectorScreen} />
        ) : (
          <Stack.Screen name="Home" component={HomeScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator