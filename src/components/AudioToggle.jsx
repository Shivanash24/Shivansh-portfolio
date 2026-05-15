import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import './AudioToggle.css';

const AudioToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Placeholder audio source, since the user didn't specify one
    // We create a silent audio context if actual audio isn't available, or just toggle state
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleAudio = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log('Audio playback prevented', e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <button className="audio-toggle-btn" onClick={toggleAudio} aria-label="Toggle background music">
      {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      <span className="audio-tooltip">Toggle Music</span>
    </button>
  );
};

export default AudioToggle;
