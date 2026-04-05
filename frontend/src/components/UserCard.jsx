import './UserCard.css';

export default function UserCard({ user, onEdit, onDelete }) {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      onDelete(user.id);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="user-card">
      <div className="user-card-header">
        <h4>{user.name}</h4>
        <div className="user-actions">
          <button className="btn-icon btn-edit" onClick={() => onEdit(user)} title="Edit">
            ✏️
          </button>
          <button className="btn-icon btn-delete" onClick={handleDelete} title="Delete">
            🗑️
          </button>
        </div>
      </div>

      <div className="user-card-body">
        <p>
          <strong>Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a>
        </p>
        {user.bio && (
          <p>
            <strong>Bio:</strong> {user.bio}
          </p>
        )}
        <p className="user-date">
          <strong>Created:</strong> {formatDate(user.created_at)}
        </p>
      </div>
    </div>
  );
}
