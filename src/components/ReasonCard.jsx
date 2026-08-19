import Typewriter from "./Typewriter";

export default function ReasonCard({ reason, visible }) {
  return (
    <div className={`reason-card ${visible ? "card-visible" : ""}`}>
      <div className="card-glow" />

      <div className="card-inner">
        <div className="card-number">
          {String(reason.id).padStart(2, "0")}
        </div>

        <div className="card-heart">♡</div>

        <div className="card-content">
          <p className="card-small-title">
            I LOVE YOU BECAUSE...
          </p>

          <h2>{reason.title}</h2>

          <p className="card-description">
            <Typewriter text={reason.text} speed={20} />
          </p>
        </div>

        <div className="card-decoration">
          <span>✦</span>
          <span>♡</span>
          <span>✦</span>
        </div>
      </div>
    </div>
  );
}