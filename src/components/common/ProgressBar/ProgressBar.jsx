import './ProgressBar.css';

export default function ProgressBar({ value = 0, max = 100 }) {
  const percentage = (value / max) * 100;
  return (
    <div className="progress-container">
      <div className="progress-bar" style={{ width: `${percentage}%` }}></div>
    </div>
  );
}
