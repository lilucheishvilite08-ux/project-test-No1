import { createContext, useContext, useEffect, useRef, useState } from "react";

const MusicContext = createContext();

const playlist = ["/audio/song1.mp3", "/audio/song2.mp3", "/audio/song3.mp3"];

export function MusicProvider({ children }) {
  const audioRef = useRef(null);

  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [volume, setVolumeState] = useState(0.3);

  const playMusic = async () => {
    setHasStarted(true);

    if (!audioRef.current) return;

    audioRef.current.volume = volume;

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Music could not start:", error);
    }
  };

  const pauseMusic = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  const setVolume = (newVolume) => {
    setVolumeState(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const nextSong = () => {
    setCurrentSong((previous) => (previous + 1) % playlist.length);
  };

  useEffect(() => {
    if (!hasStarted || !audioRef.current) return;

    audioRef.current.volume = volume;

    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch((error) => {
        console.error("Could not play next song:", error);
      });
  }, [currentSong, hasStarted]);

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        volume,
        setVolume,
        playMusic,
        pauseMusic,
        toggleMusic,
      }}
    >
      <audio
        ref={audioRef}
        src={playlist[currentSong]}
        onEnded={nextSong}
        onPlay={() => setIsPlaying(true)}
      />

      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  return useContext(MusicContext);
}
