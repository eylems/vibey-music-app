import React, { useEffect } from 'react'
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet,
  SafeAreaView,
  Alert,
  ScrollView
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useAuthStore } from '../store/authStore'
import { useState } from 'react'
import { audioService } from '../services/audioService'

const HomeScreen = () => {
  const { 
    user, 
    logout, 
    dailySong, 
    likedSongs, 
    currentMood,
    getDailySong, 
    likeSong, 
    unlikeSong 
  } = useAuthStore()

  
  useEffect(() => {
    if (!dailySong) {
      getDailySong()
    }
  }, [dailySong, getDailySong])

  const handleLogout = () => {
    Alert.alert(
      'Çıkış Yap',
      'Çıkış yapmak istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        { text: 'Çıkış Yap', onPress: logout, style: 'destructive' }
      ]
    )
  }
  const [isPlaying, setIsPlaying] = useState(false)

  const handleLikeSong = () => {
    if (dailySong) {
      const isLiked = likedSongs.find(s => s.id === dailySong.id)
      if (isLiked) {
        unlikeSong(dailySong.id)
      } else {
        likeSong(dailySong)
      }
    }
  }


 const handlePlayPause = async () => {
  const testUrl = 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav'
  
    try {
      if (isPlaying) {
        await audioService.pause()
        setIsPlaying(false)
      } else {
        await audioService.playPreview(testUrl)
        setIsPlaying(true)
      }
    } catch (error) {
      Alert.alert('Hata', 'Ses çalarken bir hata oluştu')
      setIsPlaying(false)
    
    }
  }
  
  useEffect(() => {
    return () => {
      audioService.stop()
    }
  }, [])
  const isLiked = dailySong ? likedSongs.find(s => s.id === dailySong.id) : false

  return (
    <LinearGradient
      colors={['#E8B4F0', '#C084FC', '#A855F7']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.userInfo}>
              <Text style={styles.welcomeText}>Hey {user?.username}! 👋</Text>
              <Text style={styles.subText}>Ready for today's vibe?</Text>
            </View>
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Text style={styles.logoutText}>⚙️</Text>
            </TouchableOpacity>
          </View> 
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{user?.streak || 0}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{likedSongs.length}</Text>
              <Text style={styles.statLabel}>Liked Songs</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{user?.totalSongs || 0}</Text>
              <Text style={styles.statLabel}>Total Played</Text>
            </View>
          </View>


         
{currentMood && (
  <View style={styles.moodCard}>
    <Text style={styles.sectionTitle}>🎭 Today's Mood</Text>
    <View style={styles.moodInfo}>
      <Text style={styles.moodEmoji}>{currentMood.emoji}</Text>
      <View style={styles.moodDetails}>
        <Text style={styles.moodName}>{currentMood.name}</Text>
        <Text style={styles.moodDescription}>{currentMood.description}</Text>
        <Text style={styles.moodStyle}>→ {currentMood.musicStyle}</Text>
      </View>
    </View>
  </View>
)}

      
          <View style={styles.songCard}>
            <Text style={styles.sectionTitle}>🎵 Today's Vibe</Text>
            {dailySong ? (
              <View style={styles.songInfo}>
                <View style={styles.albumCover}>
                  <Text style={styles.albumEmoji}>{dailySong.albumCover}</Text>
                </View>
                <View style={styles.songDetails}>
                  <Text style={styles.songTitle}>{dailySong.title}</Text>
                  <Text style={styles.songArtist}>{dailySong.artist}</Text>
                  <Text style={styles.songGenre}>{dailySong.genre}</Text>
                </View>
              </View>
            ) : (
              <Text style={styles.loadingText}>Loading today's song...</Text>
            )}
            
      
            <View style={styles.actionButtons}>
  <TouchableOpacity 
    style={styles.playButton} 
    onPress={handlePlayPause}
  >
    <Text style={styles.playButtonText}>
      {isPlaying ? '⏸️ Pause' : '▶️ Play'}
    </Text>
  </TouchableOpacity>
  
  <TouchableOpacity 
    style={[styles.likeButton, isLiked && styles.likedButton]} 
    onPress={handleLikeSong}
  >
    <Text style={styles.likeButtonText}>
      {isLiked ? '❤️' : '🤍'}
    </Text>
  </TouchableOpacity>
</View>
          </View>

          {likedSongs.length > 0 && (
            <View style={styles.likedSection}>
              <Text style={styles.sectionTitle}>💜 Your Liked Songs</Text>
              {likedSongs.slice(-3).map((song) => (
                <View key={song.id} style={styles.likedSongItem}>
                  <Text style={styles.likedSongEmoji}>{song.albumCover}</Text>
                  <View style={styles.likedSongInfo}>
                    <Text style={styles.likedSongTitle}>{song.title}</Text>
                    <Text style={styles.likedSongArtist}>{song.artist}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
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
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 20,
      marginBottom: 30,
    },
    userInfo: {
      flex: 1,
    },
    welcomeText: {
      fontSize: 24,
      color: 'white',
      fontWeight: 'bold',
      marginBottom: 5,
    },
    subText: {
      fontSize: 16,
      color: 'rgba(255,255,255,0.8)',
    },
    logoutButton: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: 15,
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoutText: {
      fontSize: 18,
    },
    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 30,
    },
    statCard: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: 12,
      padding: 15,
      alignItems: 'center',
      flex: 1,
      marginHorizontal: 5,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
    },
    statNumber: {
      fontSize: 24,
      fontWeight: 'bold',
      color: 'white',
      marginBottom: 5,
    },
    statLabel: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.8)',
      textAlign: 'center',
    },
    songCard: {
      backgroundColor: 'rgba(255,255,255,0.25)',
      borderRadius: 20,
      padding: 25,
      marginBottom: 30,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: 'white',
      marginBottom: 20,
    },
    songInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 25,
    },
    albumCover: {
      backgroundColor: 'rgba(255,255,255,0.3)',
      borderRadius: 15,
      width: 80,
      height: 80,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 15,
    },
    albumEmoji: {
      fontSize: 35,
    },
    songDetails: {
      flex: 1,
    },
    songTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: 'white',
      marginBottom: 5,
    },
    songArtist: {
      fontSize: 16,
      color: 'rgba(255,255,255,0.9)',
      marginBottom: 3,
    },
    songGenre: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.7)',
      fontStyle: 'italic',
    },
    loadingText: {
      fontSize: 16,
      color: 'rgba(255,255,255,0.8)',
      textAlign: 'center',
      padding: 20,
    },
    actionButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    playButton: {
      backgroundColor: 'rgba(255,255,255,0.9)',
      borderRadius: 12,
      paddingVertical: 12,
      paddingHorizontal: 30,
      flex: 1,
      marginRight: 10,
      alignItems: 'center',
    },
    playButtonText: {
      color: '#8B5A9F',
      fontSize: 16,
      fontWeight: 'bold',
    },
    likeButton: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: 12,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.4)',
    },
    likedButton: {
      backgroundColor: 'rgba(255,100,100,0.3)',
    },
    likeButtonText: {
      fontSize: 20,
    },
    likedSection: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: 15,
      padding: 20,
      marginBottom: 30,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
    },
    likedSongItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15,
    },
    likedSongEmoji: {
      fontSize: 25,
      marginRight: 15,
    },
    likedSongInfo: {
      flex: 1,
    },
    likedSongTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: 'white',
      marginBottom: 3,
    },
    likedSongArtist: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.8)',
    },
    moodCard: {
      backgroundColor: 'rgba(255,255,255,0.15)',
      borderRadius: 15,
      padding: 20,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.2)',
    },
    moodInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    moodEmoji: {
      fontSize: 50,
      marginRight: 15,
    },
    moodDetails: {
      flex: 1,
    },
    moodName: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'white',
      marginBottom: 5,
    },
    moodDescription: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.9)',
      marginBottom: 3,
    },
    moodStyle: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.7)',
      fontStyle: 'italic',
    },
  })
  
  export default HomeScreen