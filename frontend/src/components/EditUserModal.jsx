import UserForm from './UserForm';
import './EditUserModal.css';

export default function EditUserModal({ user, onUpdate, onClose }) {
  if (!user) return null;

  const handleUpdate = async (updatedData) => {
    await onUpdate(user.id, updatedData);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
        <UserForm
          initialData={user}
          onSubmit={handleUpdate}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
