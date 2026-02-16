import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { avdhanAPI } from '../services/api';
import './FormPage.css';

const AvdhanForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    audioUrl: '',
    thumbnailUrl: '',
    duration: 0,
  });
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      loadData();
    }
  }, [id]);

  const loadData = async () => {
    try {
      const response = await avdhanAPI.getAll();
      const item = response.data.find((i) => i.id === id);
      if (item) {
        setFormData({
          title: item.title || '',
          description: item.description || '',
          audioUrl: item.audioUrl || '',
          thumbnailUrl: item.thumbnailUrl || '',
          duration: item.duration || 0,
        });
      }
    } catch (err) {
      alert('Failed to load data');
    } finally {
      setLoadingData(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'duration' ? parseInt(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        await avdhanAPI.update(id, formData);
      } else {
        await avdhanAPI.create(formData);
      }
      navigate('/avdhan');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="form-page">
      <div className="page-header">
        <h1>{isEdit ? 'Edit Avdhan' : 'Create Avdhan'}</h1>
        <button onClick={() => navigate('/avdhan')} className="back-button">
          ← Back
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <div className="form-group">
          <label>Audio URL *</label>
          <input
            type="url"
            name="audioUrl"
            value={formData.audioUrl}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Thumbnail URL</label>
          <input
            type="url"
            name="thumbnailUrl"
            value={formData.thumbnailUrl}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Duration (seconds)</label>
          <input
            type="number"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            min="0"
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/avdhan')} className="cancel-button">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="submit-button">
            {loading ? 'Saving...' : isEdit ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AvdhanForm;

