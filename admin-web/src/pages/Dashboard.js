import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const managementCards = [
    { title: 'Avdhan', icon: '🎵', path: '/avdhan', color: '#3498db' },
    { title: 'Samagam', icon: '📅', path: '/samagam', color: '#e67e22' },
    { title: 'Patrika', icon: '📖', path: '/patrika', color: '#e74c3c' },
    { title: 'Users', icon: '👥', path: '/users', color: '#27ae60' },
    { title: 'Donations', icon: '❤️', path: '/donations', color: '#9b59b6' },
    { title: 'Paath Forms', icon: '📋', path: '/paath-forms', color: '#34495e' },
  ];

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name || user?.email}</p>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        <h2>Content Management</h2>
        <div className="cards-grid">
          {managementCards.map((card) => (
            <div
              key={card.path}
              className="management-card"
              onClick={() => navigate(card.path)}
              style={{ borderTopColor: card.color }}
            >
              <div className="card-icon" style={{ color: card.color }}>
                {card.icon}
              </div>
              <h3>{card.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

