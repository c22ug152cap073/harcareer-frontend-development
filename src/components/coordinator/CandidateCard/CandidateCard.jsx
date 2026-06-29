import './CandidateCard.css';

export default function CandidateCard({ candidate }) {
  const { name, email, position, status } = candidate || {};
  
  return (
    <div className="candidate-card">
      <div className="candidate-header">
        <h3 className="candidate-name">{name}</h3>
      </div>
      <div className="candidate-details">
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Position:</strong> {position}</p>
        <p><strong>Status:</strong> {status}</p>
      </div>
      <div className="candidate-actions">
        <button className="action-btn view">View</button>
        <button className="action-btn edit">Edit</button>
        <button className="action-btn delete">Delete</button>
      </div>
    </div>
  );
}
