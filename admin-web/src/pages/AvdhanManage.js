import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { avdhanAPI } from '../services/api';
import './ManagePage.css';

const AvdhanManage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const response = await avdhanAPI.getAll();
      setItems(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load Avdhan');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      await avdhanAPI.delete(id);
      loadItems();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete');
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="manage-page">
      <div className="page-header">
        <h1>Manage Avdhan</h1>
        <button onClick={() => navigate('/avdhan/new')} className="add-button">
          + Add New
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-state">No Avdhan records found</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.description || '-'}</td>
                  <td>{item.duration ? `${item.duration}s` : '-'}</td>
                  <td>
                    <button
                      onClick={() => navigate(`/avdhan/edit/${item.id}`)}
                      className="edit-button"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id, item.title)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AvdhanManage;

