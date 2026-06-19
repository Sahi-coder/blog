import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <div className="masthead-brand">
          <div className="masthead-title">
            <Link to="/">Marginal</Link>
          </div>
          <div className="masthead-tag">notes &amp; essays, with room to talk back</div>
        </div>

        <nav className="masthead-nav">
          <Link to="/">Index</Link>
          {user ? (
            <>
              <Link to="/my-posts">My Posts</Link>
              <Link to="/new-post" className="btn btn-sm">
                + New Entry
              </Link>
              <button type="button" className="linklike" onClick={handleLogout}>
                Sign out ({user.username})
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Sign in</Link>
              <Link to="/register" className="btn btn-sm">
                Join
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
