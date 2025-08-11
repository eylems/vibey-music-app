import React, { useState } from 'react'
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet,
  Alert,
  SafeAreaView
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useAuthStore } from '../store/authStore'

const LoginScreen = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuthStore()

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun')
      return
    }
    
    login(email, password)
  }

  return (
    <LinearGradient
      colors={['#E8B4F0', '#C084FC', '#A855F7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.welcomeText}>Welcome to</Text>
          <Text style={styles.appName}>Vibey</Text>
          <Text style={styles.subtitle}>Discover your daily musical vibe</Text>
          
          <View style={styles.formContainer}>
            <Text style={styles.inputLabel}>Your Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="rgba(255,255,255,0.7)"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="rgba(255,255,255,0.7)"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            
            <TouchableOpacity>
              <Text style={styles.forgotPassword}>Forgot password?</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    content: {
      flex: 1,
      paddingHorizontal: 30,
      justifyContent: 'center',
    },
    welcomeText: {
      fontSize: 18,
      color: 'white',
      textAlign: 'center',
      marginBottom: 5,
      fontWeight: '400',
    },
    appName: {
      fontSize: 32,
      color: 'white',
      textAlign: 'center',
      fontWeight: 'bold',
      marginBottom: 10,
    },
    subtitle: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.8)',
      textAlign: 'center',
      marginBottom: 40,
      lineHeight: 20,
    },
    formContainer: {
      marginTop: 20,
    },
    inputLabel: {
      fontSize: 16,
      color: 'white',
      marginBottom: 8,
      marginLeft: 5,
      fontWeight: '500',
    },
    input: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: 12,
      paddingHorizontal: 20,
      paddingVertical: 15,
      fontSize: 16,
      color: 'white',
      marginBottom: 20,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
    },
    forgotPassword: {
      color: 'white',
      textAlign: 'right',
      fontSize: 14,
      marginBottom: 30,
      textDecorationLine: 'underline',
    },
    loginButton: {
      backgroundColor: '#8B5A9F',
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginTop: 10,
    },
    loginButtonText: {
      color: 'white',
      fontSize: 18,
      fontWeight: 'bold',
    },
  })
  
  export default LoginScreen