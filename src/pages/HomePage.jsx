import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { asyncPopulateUsersAndThreads } from '../states/shared/action';
import { asyncAddThread, asyncToggleUpVoteThread, asyncToggleDownVoteThread } from '../states/threads/action';
import ThreadList from '../components/ThreadList';
import ThreadInput from '../components/ThreadInput';

function HomePage() {
  const { threads = [], users = [], authUser } = useSelector((states) => states);
  const dispatch = useDispatch();

  const [activeCategory, setActiveCategory] = useState('');
  const [showInput, setShowInput] = useState(false);

  useEffect(() => {
    dispatch(asyncPopulateUsersAndThreads());
  }, [dispatch]);

  const onAddThread = ({ title, body, category }) => {
    dispatch(asyncAddThread({ title, body, category }));
    setShowInput(false);
  };

  const onUpvote = (id) => {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberikan upvote.');
      return;
    }
    dispatch(asyncToggleUpVoteThread(id));
  };

  const onDownvote = (id) => {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberikan downvote.');
      return;
    }
    dispatch(asyncToggleDownVoteThread(id));
  };

  // Get unique categories
  const categories = Array.from(new Set(threads.map((t) => t.category))).filter(Boolean);

  const threadList = threads.map((thread) => ({
    ...thread,
    user: users.find((user) => user.id === thread.ownerId) || { name: 'Unknown', avatar: '' },
    authUser: authUser ? authUser.id : null,
  }));

  const filteredThreads = activeCategory
    ? threadList.filter((thread) => thread.category === activeCategory)
    : threadList;

  return (
    <section className="home-page">
      <h1 className="page-title">Forum Diskusi</h1>

      {authUser && showInput && (
        <ThreadInput addThread={onAddThread} />
      )}

      {categories.length > 0 && (
        <div className="categories">
          <button
            type="button"
            className={`category-btn ${activeCategory === '' ? 'active' : ''}`}
            onClick={() => setActiveCategory('')}
          >
            #Semua
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              #
              {category}
            </button>
          ))}
        </div>
      )}

      <ThreadList
        threads={filteredThreads}
        upvote={onUpvote}
        downvote={onDownvote}
      />

      {authUser ? (
        <button
          type="button"
          className="fab"
          onClick={() => setShowInput(!showInput)}
          title="Buat Thread Baru"
        >
          <FiPlus />
        </button>
      ) : (
        <Link to="/login" className="fab" title="Login untuk buat thread">
          <FiPlus />
        </Link>
      )}
    </section>
  );
}

export default HomePage;
