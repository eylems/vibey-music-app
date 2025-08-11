class AudioService {
    private audio: any = null
    private isPlaying: boolean = false
  
    async playPreview(previewUrl: string): Promise<void> {
      try {
        console.log('Trying to play:', previewUrl)
        console.log('Audio service called with URL:', previewUrl)
     
        this.isPlaying = true
        
        setTimeout(() => {
          this.isPlaying = false
          console.log('Audio playback finished (simulated)')
        }, 3000)
  
      } catch (error) {
        console.error('Audio play error:', error)
        this.isPlaying = false
      }
    }
  
    async pause(): Promise<void> {
      console.log('Audio paused')
      this.isPlaying = false
    }
  
    async stop(): Promise<void> {
      console.log('Audio stopped')
      this.isPlaying = false
    }
  
    getIsPlaying(): boolean {
      return this.isPlaying
    }
  }
  
  export const audioService = new AudioService()