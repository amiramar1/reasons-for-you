import { useState } from "react";
import Progress from "../components/Progress";
import ReasonCard from "../components/ReasonCard";
import HoldButton from "../components/HoldButton";
import { reasons } from "../data/reasons";

export default function Reasons({ onFinish }) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const nextReason = () => {
    if (transitioning) return;

    setTransitioning(true);

    setTimeout(() => {
      if (current === reasons.length - 1) {
        onFinish();
        return;
      }

      setCurrent((prev) => prev + 1);
      setTransitioning(false);
    }, 500);
  };

  const reason = reasons[current];

  return (
    <main className="reasons-page">

      <header className="reasons-header">
        <p className="header-label">
          FOR YOU, ALWAYS
        </p>

        <div className="header-heart">
          ♥
        </div>
      </header>

      <section className="reasons-content">

        <Progress
          current={current + 1}
          total={reasons.length}
        />

        <div
          className={`card-stage ${
            transitioning ? "card-exiting" : ""
          }`}
        >
          <ReasonCard
            reason={reason}
            visible={!transitioning}
          />
        </div>

        <div className="interaction-area">
          <HoldButton
            onComplete={nextReason}
            disabled={transitioning}
          />

          <p className="interaction-hint">
            Take your time. There’s no rush. ♡
          </p>
        </div>

      </section>

    </main>
  );
}