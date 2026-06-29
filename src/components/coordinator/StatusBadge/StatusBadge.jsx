import './StatusBadge.css';

export default function StatusBadge({ status }) {
  return (
    <span className={`status-badge status-${status?.toLowerCase() || 'pending'}`}>
      {status || 'Pending'}
    </span>
  );
}
