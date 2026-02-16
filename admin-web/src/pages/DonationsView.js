import { useState, useEffect } from 'react';
import { donationsAPI } from '../services/api';
import './ManagePage.css';

const DonationsView = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    try {
      setLoading(true);
      const response = await donationsAPI.getAll();
      setDonations(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load donations');
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = donations.reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);
  const completedAmount = donations
    .filter((d) => d.status === 'completed')
    .reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="manage-page">
      <div className="page-header">
        <h1>Donations</h1>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', flex: 1 }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>Total Donations</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#27ae60' }}>
            ₹{totalAmount.toFixed(2)}
          </p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', flex: 1 }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>Completed</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#3498db' }}>
            ₹{completedAmount.toFixed(2)}
          </p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', flex: 1 }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>Total Count</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#333' }}>
            {donations.length}
          </p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Payment ID</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {donations.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">No donations found</td>
              </tr>
            ) : (
              donations.map((donation) => (
                <tr key={donation.id}>
                  <td>{donation.name || '-'}</td>
                  <td>{donation.email || '-'}</td>
                  <td>₹{parseFloat(donation.amount || 0).toFixed(2)}</td>
                  <td>
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        background:
                          donation.status === 'completed' ? '#27ae60' : '#f39c12',
                        color: 'white',
                        fontSize: '12px',
                      }}
                    >
                      {donation.status || 'pending'}
                    </span>
                  </td>
                  <td>{donation.paymentId || '-'}</td>
                  <td>
                    {donation.createdAt
                      ? new Date(donation.createdAt).toLocaleDateString()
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

export default DonationsView;

