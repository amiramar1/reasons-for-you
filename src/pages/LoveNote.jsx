import { useRef, useState } from "react";

export default function LoveNote() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = async () => {
    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch (error) {
      console.error("Could not play the song:", error);
    }
  };

  return (
    <main className="love-note-page">
      <audio
        ref={audioRef}
        src="/music/our-song.mp3"
        loop
      />

      <div className="love-note-content">
        {!playing ? (
          <>
            <div className="love-note-heart">♡</div>

            <p className="eyebrow">JUST FOR YOU...</p>

            <h1>
              Hey, <span>you.</span>
            </h1>

            <p className="little-intro">
              Before you read anything...
            </p>

            <button
              className="song-button"
              onClick={handlePlay}
            >
              <span className="song-icon">♪</span>
              <span>Press here... I think you'll like this ♡</span>
            </button>
          </>
        ) : (
          <div className="love-message">
            <div className="love-note-heart">♡</div>

            <div className="song-playing">
              <span>♪</span>
              <p>Now read this...</p>
            </div>

            <h2>
              I love you.
              <br />
              <span>So, so much.</span>
            </h2>

            <p>
              More than I can explain with words.
            </p>

            <p>
              You make my days a little better just by being in them.
            </p>

            <p className="love-note-special">
              And I'm really, really happy that it's you. ♡
            </p>

            <div className="big-love">
              That's all I wanted you to know.
            </div>
          </div>
        )}
      </div>
    </main>
  );
}