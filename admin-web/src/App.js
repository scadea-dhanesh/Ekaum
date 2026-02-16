import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AvdhanManage from './pages/AvdhanManage';
import AvdhanForm from './pages/AvdhanForm';
import SamagamManage from './pages/SamagamManage';
import SamagamForm from './pages/SamagamForm';
import PatrikaManage from './pages/PatrikaManage';
import PatrikaForm from './pages/PatrikaForm';
import UsersManage from './pages/UsersManage';
import DonationsView from './pages/DonationsView';
import PaathFormsView from './pages/PaathFormsView';
import './App.css';

// Redirect to dashboard if already logged in
const LoginRoute = () => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (user && isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Login />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginRoute />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/avdhan"
            element={
              <ProtectedRoute>
                <AvdhanManage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/avdhan/new"
            element={
              <ProtectedRoute>
                <AvdhanForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/avdhan/edit/:id"
            element={
              <ProtectedRoute>
                <AvdhanForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/samagam"
            element={
              <ProtectedRoute>
                <SamagamManage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/samagam/new"
            element={
              <ProtectedRoute>
                <SamagamForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/samagam/edit/:id"
            element={
              <ProtectedRoute>
                <SamagamForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patrika"
            element={
              <ProtectedRoute>
                <PatrikaManage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patrika/new"
            element={
              <ProtectedRoute>
                <PatrikaForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patrika/edit/:id"
            element={
              <ProtectedRoute>
                <PatrikaForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <UsersManage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/donations"
            element={
              <ProtectedRoute>
                <DonationsView />
              </ProtectedRoute>
            }
          />
          <Route
            path="/paath-forms"
            element={
              <ProtectedRoute>
                <PaathFormsView />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
