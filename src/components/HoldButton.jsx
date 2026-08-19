import { useEffect, useRef, useState } from "react";

export default function HoldButton({ onComplete, disabled }) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);

  const intervalRef = useRef(null);

  const startHolding = () => {
    if (disabled) return;

    setHolding(true);
    setProgress(0);

    let value = 0;

    intervalRef.current = setInterval(() => {
      value += 2;

      setProgress(value);

      if (value >= 100) {
        clearInterval(intervalRef.current);
        setHolding(false);
        setProgress(0);
        onComplete();
      }
    }, 20);
  };

  const stopHolding = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    setHolding(false);
    setProgress(0);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <button
      className={`hold-button ${holding ? "holding" : ""}`}
      onMouseDown={startHolding}
      onMouseUp={stopHolding}
      onMouseLeave={stopHolding}
      onTouchStart={startHolding}
      onTouchEnd={stopHolding}
      disabled={disabled}
    >
      <span
        className="hold-progress"
        style={{ width: `${progress}%` }}
      />

      <span className="hold-content">
        <span className="hold-icon">
          {holding ? "♡" : "→"}
        </span>

        <span>
          {holding
            ? "Keep holding..."
            : "Hold to reveal the next one"}
        </span>
      </span>
    </button>
  );
}