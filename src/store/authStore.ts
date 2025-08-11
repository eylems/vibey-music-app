import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

// mood character tipi
interface MoodCharacter {
    id: string
    name: string
    emoji: string
    description: string
    musicStyle: string
}

// şarkı tipi
interface Song {
    id: string
    title: string
    artist: string
    genre?: string
    spotifyUrl?: string
    albumCover?: string
    previewUrl?: string | null
}

// kullanıcı tipi
interface User {
    id: string
    username: string
    email?: string
    streak: number
    totalSongs: number
}

// store'un state tip
interface AuthState {
    isAuthenticated: boolean
    user: User | null
    dailySong: Song | null
    likedSongs: Song[]
    currentMood: MoodCharacter | null
    moodSelected: boolean
    isLoadingSongs: boolean
    login: (username: string, password: string) => void
    logout: () => void
    likeSong: (song: Song) => void
    unlikeSong: (songId: string) => void
    getDailySong: () => Promise<void>
    setDailyMood: (mood: MoodCharacter) => void
}

// şarkı kategorileri
const songsByMood = {
    ironman: [
        { id: '1', title: 'Eye of the Tiger', artist: 'Survivor', genre: 'Rock', albumCover: '🔥', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '2', title: 'Thunder', artist: 'Imagine Dragons', genre: 'Pop Rock', albumCover: '⚡', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '3', title: 'Confident', artist: 'Demi Lovato', genre: 'Pop', albumCover: '💪', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' }
    ],
    gandalf: [
        { id: '4', title: 'Clair de Lune', artist: 'Debussy', genre: 'Classical', albumCover: '🌙', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '5', title: 'The Sound of Silence', artist: 'Simon & Garfunkel', genre: 'Folk', albumCover: '🧘‍♂️', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '6', title: 'Mad World', artist: 'Gary Jules', genre: 'Alternative', albumCover: '🌌', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' }
    ],
    joker: [
        { id: '7', title: 'Heathens', artist: 'Twenty One Pilots', genre: 'Alternative', albumCover: '🃏', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '8', title: 'Villain', artist: 'K/DA', genre: 'Electronic', albumCover: '💀', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '9', title: 'Bad Guy', artist: 'Billie Eilish', genre: 'Pop', albumCover: '😈', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' }
    ],
    mia: [
        { id: '10', title: 'La La Land', artist: 'Ryan Gosling', genre: 'Jazz', albumCover: '🌸', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '11', title: 'Dream a Little Dream', artist: 'Ella Fitzgerald', genre: 'Jazz', albumCover: '💫', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '12', title: 'Moon River', artist: 'Audrey Hepburn', genre: 'Jazz', albumCover: '🌊', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' }
    ],
    flash: [
        { id: '13', title: 'Titanium', artist: 'David Guetta ft. Sia', genre: 'Electronic', albumCover: '⚡', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '14', title: 'Levels', artist: 'Avicii', genre: 'EDM', albumCover: '🎛️', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '15', title: 'Bangarang', artist: 'Skrillex', genre: 'Dubstep', albumCover: '🔊', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' }
    ],
    elsa: [
        { id: '16', title: 'Let It Go', artist: 'Idina Menzel', genre: 'Pop Ballad', albumCover: '❄️', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '17', title: 'Someone Like You', artist: 'Adele', genre: 'Pop Ballad', albumCover: '💎', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { id: '18', title: 'Breathe Me', artist: 'Sia', genre: 'Pop Ballad', albumCover: '🕊️', previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' }
    ]
}


export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            isAuthenticated: false,
            user: null,
            dailySong: null,
            likedSongs: [],
            currentMood: null,
            moodSelected: false,
            isLoadingSongs: false,

            login: (username: string, password: string) => {
                if (username && password) {
                    const user: User = {
                        id: '1',
                        username: username,
                        email: `${username}@example.com`,
                        streak: 1,
                        totalSongs: 0
                    }

                    set({
                        isAuthenticated: true,
                        user: user,
                        moodSelected: false
                    })
                }
            },

           
            logout: () => {
                set({
                    isAuthenticated: false,
                    user: null,
                    dailySong: null,
                    likedSongs: [],
                    currentMood: null,
                    moodSelected: false
                })
            },

            
            getDailySong: async () => {
                const currentMood = get().currentMood
                if (!currentMood) return
                
                set({ isLoadingSongs: true })
                
                try {
                    const fallbackSongs = songsByMood[currentMood.id as keyof typeof songsByMood] || []
                    if (fallbackSongs.length > 0) {
                        const today = new Date().toDateString()
                        const songIndex = Math.abs(today.split('').reduce((a, b) => {
                            a = ((a << 5) - a) + b.charCodeAt(0)
                            return a & a
                        }, 0)) % fallbackSongs.length
                        
                        set({ dailySong: fallbackSongs[songIndex] })
                    }
                } catch (error) {
                    console.error('Error fetching songs:', error)
                } finally {
                    set({ isLoadingSongs: false })
                }
            },

            
            likeSong: (song: Song) => {
                const currentLiked = get().likedSongs
                if (!currentLiked.find(s => s.id === song.id)) {
                    set({
                        likedSongs: [...currentLiked, song]
                    })

                    const user = get().user
                    if (user) {
                        set({
                            user: {
                                ...user,
                                totalSongs: user.totalSongs + 1
                            }
                        })
                    }
                }
            },
            unlikeSong: (songId: string) => {
                const currentLiked = get().likedSongs
                set({
                    likedSongs: currentLiked.filter(s => s.id !== songId)
                })
            },

          
            setDailyMood: (mood: MoodCharacter) => {
                set({
                    currentMood: mood,
                    moodSelected: true
                })
            }
        }),
        {
            name: 'vibey-storage',
            storage: createJSONStorage(() => AsyncStorage)
        }
    )
)