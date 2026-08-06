import React from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import { FiLogOut, FiMessageSquare } from 'react-icons/fi';

function Navigation({ authUser, signOut }) {
  const location = useLocation();

  return (
    <header className="navigation">
      <div className="nav-brand">
        <Link to="/">
          <h1>
            <FiMessageSquare style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            ForumDev
          </h1>
        </Link>
      </div>

      <nav className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Threads</Link>
        <Link to="/leaderboards" className={location.pathname === '/leaderboards' ? 'active' : ''}>Leaderboards</Link>
        {authUser ? (
          <div className="nav-user">
            <img src={authUser.avatar} alt={authUser.name} title={authUser.name} className="avatar" />
            <button type="button" onClick={signOut} className="btn-logout" title="Logout">
              <FiLogOut size={18} />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="btn-primary"
            style={{
              backgroundColor: 'var(--color-primary)', color: 'white', padding: '6px 16px', borderRadius: '4px', fontWeight: 600,
            }}
          >
            Log In
          </Link>
        )}
      </nav>
    </header>
  );
}

const authUserShape = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
};

Navigation.propTypes = {
  authUser: PropTypes.shape(authUserShape),
  signOut: PropTypes.func.isRequired,
};

export default Navigation;
