import { useState } from "react";

export default function Welcome({ onStart }) {
  const [opening, setOpening] = useState(false);

  const handleStart = () => {
    setOpening(true);

    setTimeout(() => {
      onStart();
    }, 700);
  };

  return (
    <main className={`welcome-page ${opening ? "opening" : ""}`}>
      <div className="welcome-content">

        <div className="tiny-heart">
          ♡
        </div>

        <p className="eyebrow">
          SOMETHING I MADE FOR YOU
        </p>

        <h1>
          A few reasons
          <br />
          <span>why I love you.</span>
        </h1>

        <p className="welcome-description">
          There are probably more reasons than I could
          ever fit on a screen...
          <br />
          but I wanted to show you some of them anyway.
        </p>

        <button
          className="start-button"
          onClick={handleStart}
        >
          <span>Open it</span>
          <span className="button-arrow">→</span>
        </button>

        <p className="under-button">
          Made with a little too much love ♡
        </p>
      </div>
    </main>
  );
}