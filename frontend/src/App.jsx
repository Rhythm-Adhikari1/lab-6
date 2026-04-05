import { useState, useEffect } from 'react';
import { userAPI } from './api/client';
import UserForm from './components/UserForm';
import UserCard from './components/UserCard';
import EditUserModal from './components/EditUserModal';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingUser, setEditingUser] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await userAPI.getUsers();
      setUsers(response.data.results || response.data);
    } catch (err) {
      setError('Failed to fetch users. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Load users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Create new user
  const handleCreateUser = async (userData) => {
    try {
      const response = await userAPI.createUser(userData);
      setUsers([response.data, ...users]);
      setError('');
    } catch (err) {
      setError(err.response?.data?.email?.[0] || 'Failed to create user');
      throw err;
    }
  };

  // Update user
  const handleUpdateUser = async (id, userData) => {
    try {
      const response = await userAPI.updateUser(id, userData);
      setUsers(users.map((u) => (u.id === id ? response.data : u)));
      setError('');
    } catch (err) {
      setError('Failed to update user');
      throw err;
    }
  };

  // Delete user
  const handleDeleteUser = async (id) => {
    try {
      await userAPI.deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
      setError('');
    } catch (err) {
      setError('Failed to delete user');
      console.error(err);
    }
  };

  // Open edit modal
  const handleEditClick = (user) => {
    setEditingUser(user);
  };

  // Close edit modal
  const handleCloseEdit = () => {
    setEditingUser(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>👥 User Management</h1>
        <p>Create, Read, Update, and Delete users</p>
      </header>

      <main className="app-main">
        <div className="container">
          {error && <div className="error-banner">{error}</div>}

          {/* User Form */}
          <UserForm onSubmit={handleCreateUser} />

          {/* Users List */}
          <section className="users-section">
            <h2>Users ({users.length})</h2>

            {loading ? (
              <div className="loading">Loading users...</div>
            ) : users.length === 0 ? (
              <div className="empty-state">
                <p>No users yet. Create one to get started!</p>
              </div>
            ) : (
              <div className="users-grid">
                {users.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteUser}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Edit Modal */}
      <EditUserModal
        user={editingUser}
        onUpdate={handleUpdateUser}
        onClose={handleCloseEdit}
      />
    </div>
  );
}

export default App;
