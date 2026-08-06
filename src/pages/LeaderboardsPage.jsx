import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { asyncReceiveLeaderboards } from '../states/leaderboards/action';
import LeaderboardItem from '../components/LeaderboardItem';

function LeaderboardsPage() {
  const { leaderboards = [] } = useSelector((states) => states);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncReceiveLeaderboards());
  }, [dispatch]);

  return (
    <section className="leaderboards-page">
      <h1 className="page-title">Klasemen Pengguna Aktif</h1>

      <div className="leaderboard-list">
        <div style={{
          display: 'flex', justifyContent: 'space-between', padding: '1.25rem 2rem', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.05)',
        }}
        >
          <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Pengguna</span>
          <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Skor</span>
        </div>

        {leaderboards.map(({ user, score }) => (
          <LeaderboardItem key={user.id} user={user} score={score} />
        ))}

        {leaderboards.length === 0 && (
          <div className="empty-state">
            <p>Belum ada pengguna di leaderboard.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default LeaderboardsPage;
