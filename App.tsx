import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Image } from 'react-native'
import AppNavigator from './src/navigation/AppNavigator'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    console.log('Starting splash timer...')
    
    const timer = setTimeout(() => {
      console.log('Splash timer finished')
      setShowSplash(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (showSplash) {
    return (
      <View style={styles.splashContainer}>
        <Image 
          source={require('./assets/splash.jpg')} 
          style={styles.splashImage}
          resizeMode="cover"
        />
        <View style={styles.overlay}>
          <Text style={styles.splashText}>Vibey</Text>
          <Text style={styles.subText}>Loading your vibe...</Text>
        </View>
      </View>
    )
  }

  return <AppNavigator />
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#A855F7',
  },
  splashImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(168, 85, 247, 0.6)', // Mor overlay
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashText: {
    fontSize: 40,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 10,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subText: {
    fontSize: 16,
    color: 'white',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  }
})