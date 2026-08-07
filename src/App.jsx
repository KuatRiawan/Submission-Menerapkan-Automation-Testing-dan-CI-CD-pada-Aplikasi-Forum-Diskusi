//import React, { useEffect } from 'react';
//import { Routes, Route } from 'react-router-dom';
//import { useSelector, useDispatch } from 'react-redux';
//import loadingBarPkg from 'react-redux-loading-bar';

import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import LeaderboardsPage from './pages/LeaderboardsPage';
import { asyncPreloadProcess } from './states/isPreload/action';
import { asyncUnsetAuthUser } from './states/authUser/action';

const LoadingBar = typeof loadingBarPkg === 'object' && loadingBarPkg.default
  ? loadingBarPkg.default
  : loadingBarPkg;

function App() {
  const { authUser, isPreload } = useSelector((states) => states);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncPreloadProcess());
  }, [dispatch]);

  const onSignOut = () => {
    dispatch(asyncUnsetAuthUser());
  };

  if (isPreload) {
    return null;
  }

  return (
    <div className="app-container">
      <header>
        <LoadingBar
          style={{
            backgroundColor: 'var(--color-primary)',
            height: '4px',
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 9999,
          }}
        />
      </header>
      <Navigation authUser={authUser} signOut={onSignOut} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/threads/:id" element={<DetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/leaderboards" element={<LeaderboardsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
