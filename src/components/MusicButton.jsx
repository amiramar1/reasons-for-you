import { useEffect, useRef, useState } from "react";

export default function MusicButton() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio("/music/our-song.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.25;

    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        console.log("Music playback requires user interaction.");
      }
    }
  };

  return (
    <button
      className="music-button"
      onClick={toggleMusic}
      aria-label="Toggle music"
    >
      {playing ? "♫" : "♪"}
    </button>
  );
}