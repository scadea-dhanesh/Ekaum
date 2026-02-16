import { useState, useEffect } from 'react';
import { paathFormsAPI } from '../services/api';
import './ManagePage.css';

const PaathFormsView = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadForms();
  }, []);

  const loadForms = async () => {
    try {
      setLoading(true);
      const response = await paathFormsAPI.getAll();
      setForms(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load Paath forms');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="manage-page">
      <div className="page-header">
        <h1>Paath Forms</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Service Name</th>
              <th>Name</th>
              <th>Total Amount</th>
              <th>Payment Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {forms.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">No Paath forms found</td>
              </tr>
            ) : (
              forms.map((form) => (
                <tr key={form.id}>
                  <td>{form.userName || form.email || '-'}</td>
                  <td>{form.service_name}</td>
                  <td>{form.name}</td>
                  <td>₹{parseFloat(form.total_amount || 0).toFixed(2)}</td>
                  <td>
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        background:
                          form.payment_status === 'completed'
                            ? '#27ae60'
                            : form.payment_status === 'partial'
                            ? '#f39c12'
                            : '#e74c3c',
                        color: 'white',
                        fontSize: '12px',
                      }}
                    >
                      {form.payment_status || 'pending'}
                    </span>
                  </td>
                  <td>
                    {form.created_at
                      ? new Date(form.created_at).toLocaleDateString()
                      : '-'}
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

export default PaathFormsView;

