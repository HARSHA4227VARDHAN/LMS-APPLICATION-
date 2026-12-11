import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/classes')}>
        LMS
      </div>
      {user && (
        <div className="navbar-user">
          <span className="navbar-name">{user.name}</span>
          <span className={`role-badge role-${user.role}`}>{user.role}</span>
          <button className="btn btn-ghost" onClick={handleLogout}>
            Log out
          </button>
        </div>
      )}
    </header>
  );
}
