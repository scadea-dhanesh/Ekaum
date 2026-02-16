import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { patrikaAPI } from '../services/api';
import './FormPage.css';

const PatrikaForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    month: '',
    year: new Date().getFullYear(),
    pdfUrl: '',
    coverImageUrl: '',
    price: 0,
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
      const response = await patrikaAPI.getAll();
      const item = response.data.find((i) => i.id === id);
      if (item) {
        setFormData({
          title: item.title || '',
          month: item.month || '',
          year: item.year || new Date().getFullYear(),
          pdfUrl: item.pdfUrl || '',
          coverImageUrl: item.coverImageUrl || '',
          price: item.price || 0,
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
      [name]: name === 'year' || name === 'price' ? (parseFloat(value) || 0) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        await patrikaAPI.update(id, formData);
      } else {
        await patrikaAPI.create(formData);
      }
      navigate('/patrika');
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
        <h1>{isEdit ? 'Edit Patrika' : 'Create Patrika'}</h1>
        <button onClick={() => navigate('/patrika')} className="back-button">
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
          <label>Month *</label>
          <input
            type="text"
            name="month"
            value={formData.month}
            onChange={handleChange}
            placeholder="e.g., January, February"
            required
          />
        </div>

        <div className="form-group">
          <label>Year *</label>
          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            min="2000"
            max="2100"
            required
          />
        </div>

        <div className="form-group">
          <label>PDF URL *</label>
          <input
            type="url"
            name="pdfUrl"
            value={formData.pdfUrl}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Cover Image URL</label>
          <input
            type="url"
            name="coverImageUrl"
            value={formData.coverImageUrl}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Price (₹) *</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/patrika')} className="cancel-button">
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

export default PatrikaForm;

