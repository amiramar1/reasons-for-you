import { useEffect, useState } from "react";

export default function Finale({ onReplay }) {
  const [showMessage, setShowMessage] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 35 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 4,
      size: 10 + Math.random() * 20,
    }));

    setHearts(generated);

    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="finale-page">

      <div className="celebration-hearts">
        {hearts.map((heart) => (
          <span
            key={heart.id}
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
              animationDuration: `${heart.duration}s`,
              fontSize: `${heart.size}px`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <div className="finale-content">

        <div className="finale-symbol">
          ♥
        </div>

        <p className="eyebrow">
          AND ONE LAST THING...
        </p>

        <h1>
          If you thought
          <br />
          <span>that was all...</span>
        </h1>

        <div
          className={`final-message ${
            showMessage ? "message-visible" : ""
          }`}
        >
          <p>
            Those were only a few reasons.
          </p>

          <p>
            I could probably make this card
            <br />
            infinite and still not finish.
          </p>

          <div className="message-line" />

          <p className="big-message">
            Because every day,
            <br />
            you give me another
            <br />
            reason to love you.
          </p>

          <p className="forever">
            ♡
          </p>

          <p className="signature">
            Made especially for you.
          </p>
        </div>

        <button
          className="replay-button"
          onClick={onReplay}
        >
          <span>Read them again</span>
          <span>↻</span>
        </button>

      </div>
    </main>
  );
}