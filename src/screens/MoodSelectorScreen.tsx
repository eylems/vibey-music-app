import React, { useState } from 'react'
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useAuthStore } from '../store/authStore'

interface MoodCharacter {
  id: string
  name: string
  emoji: string
  description: string
  musicStyle: string
}

const moodCharacters: MoodCharacter[] = [
  {
    id: 'ironman',
    name: 'Iron Man',
    emoji: '🦸‍♂️',
    description: 'Confident & Energetic',
    musicStyle: 'Power Pop & Rock'
  },
  {
    id: 'gandalf',
    name: 'Gandalf',
    emoji: '🧙‍♂️',
    description: 'Wise & Peaceful',
    musicStyle: 'Epic & Cinematic'
  },
  {
    id: 'joker',
    name: 'Joker',
    emoji: '🃏',
    description: 'Chaotic & Wild',
    musicStyle: 'Alternative Rock'
  },
  {
    id: 'mia',
    name: 'Mia (La La Land)',
    emoji: '🌸',
    description: 'Dreamy & Romantic',
    musicStyle: 'Jazz & Indie'
  },
  {
    id: 'flash',
    name: 'Flash',
    emoji: '⚡',
    description: 'Fast & Excited',
    musicStyle: 'Electronic & Dance'
  },
  {
    id: 'elsa',
    name: 'Elsa',
    emoji: '❄️',
    description: 'Emotional & Strong',
    musicStyle: 'Pop Ballads'
  }
]

const MoodSelectorScreen = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const { setDailyMood, getDailySong } = useAuthStore()

  const handleMoodSelect = (character: MoodCharacter) => {
    setSelectedMood(character.id)
  }

  const handleContinue = () => {
    if (!selectedMood) {
      Alert.alert('Oops!', 'Please select a character that matches your mood!')
      return
    }

    const selectedCharacter = moodCharacters.find(c => c.id === selectedMood)
    if (selectedCharacter) {
      setDailyMood(selectedCharacter)
      getDailySong()
    }
  }

  return (
    <LinearGradient
      colors={['#E8B4F0', '#C084FC', '#A855F7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>How are you feeling today?</Text>
            <Text style={styles.subtitle}>Choose a character that matches your vibe</Text>
          </View>

          <ScrollView 
            style={styles.characterGrid} 
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.gridContainer}>
              {moodCharacters.map((character) => (
                <TouchableOpacity
                  key={character.id}
                  style={[
                    styles.characterCard,
                    selectedMood === character.id && styles.selectedCard
                  ]}
                  onPress={() => handleMoodSelect(character)}
                >
                  <Text style={styles.characterEmoji}>{character.emoji}</Text>
                  <Text style={styles.characterName}>{character.name}</Text>
                  <Text style={styles.characterDescription}>{character.description}</Text>
                  <Text style={styles.musicStyle}>{character.musicStyle}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <TouchableOpacity 
            style={[
              styles.continueButton,
              selectedMood && styles.continueButtonActive
            ]} 
            onPress={handleContinue}
          >
            <Text style={styles.continueButtonText}>
              {selectedMood ? "Let's find your vibe! 🎵" : "Select your mood first"}
            </Text>
          </TouchableOpacity>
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
      paddingHorizontal: 20,
    },
    header: {
      alignItems: 'center',
      paddingTop: 30,
      marginBottom: 30,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: 'white',
      textAlign: 'center',
      marginBottom: 10,
    },
    subtitle: {
      fontSize: 16,
      color: 'rgba(255,255,255,0.8)',
      textAlign: 'center',
      lineHeight: 22,
    },
    characterGrid: {
      flex: 1,
    },
    gridContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      paddingBottom: 20,
    },
    characterCard: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: 15,
      padding: 15,
      marginBottom: 15,
      width: '48%',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'rgba(255,255,255,0.3)',
      minHeight: 140,
    },
    selectedCard: {
      backgroundColor: 'rgba(255,255,255,0.4)',
      borderColor: 'rgba(255,255,255,0.8)',
      transform: [{ scale: 1.02 }],
    },
    characterEmoji: {
      fontSize: 35,
      marginBottom: 8,
    },
    characterName: {
      fontSize: 14,
      fontWeight: 'bold',
      color: 'white',
      textAlign: 'center',
      marginBottom: 5,
    },
    characterDescription: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.9)',
      textAlign: 'center',
      marginBottom: 5,
    },
    musicStyle: {
      fontSize: 10,
      color: 'rgba(255,255,255,0.7)',
      textAlign: 'center',
      fontStyle: 'italic',
    },
    continueButton: {
      backgroundColor: 'rgba(255,255,255,0.3)',
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginBottom: 30,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.4)',
    },
    continueButtonActive: {
      backgroundColor: 'rgba(255,255,255,0.9)',
    },
    continueButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#8B5A9F',
    },
  })
  
  export default MoodSelectorScreen