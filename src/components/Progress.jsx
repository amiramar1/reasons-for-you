export default function Progress({ current, total }) {
  const percentage = (current / total) * 100;

  return (
    <div className="progress-wrapper">
      <div className="progress-numbers">
        <span>
          {String(current).padStart(2, "0")}
        </span>

        <span className="progress-total">
          / {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}