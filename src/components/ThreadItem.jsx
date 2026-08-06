import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FiThumbsUp, FiThumbsDown, FiMessageSquare } from 'react-icons/fi';
import parse from 'html-react-parser';
import { postedAt } from '../utils/postedAt';

function ThreadItem({
  id,
  title,
  body,
  category,
  createdAt,
  upVotesBy,
  downVotesBy,
  totalComments,
  user,
  authUser,
  upvote,
  downvote,
}) {
  const isUpvoted = authUser && upVotesBy.includes(authUser);
  const isDownvoted = authUser && downVotesBy.includes(authUser);

  const onUpvoteClick = (event) => {
    event.stopPropagation();
    event.preventDefault();
    upvote(id);
  };

  const onDownvoteClick = (event) => {
    event.stopPropagation();
    event.preventDefault();
    downvote(id);
  };

  return (
    <div className="thread-item">
      <div className="thread-header">
        <div>
          <span className="thread-category">
            #
            {category}
          </span>
          <Link to={`/threads/${id}`}>
            <h3 className="thread-title">{title}</h3>
          </Link>
        </div>
      </div>

      <div className="thread-body">
        {parse(body)}
      </div>

      <div className="thread-footer">
        <div className="thread-actions">
          <button type="button" className={`action-btn upvote ${isUpvoted ? 'active' : ''}`} onClick={onUpvoteClick}>
            <FiThumbsUp />
            {' '}
            {upVotesBy.length}
          </button>
          <button type="button" className={`action-btn downvote ${isDownvoted ? 'active' : ''}`} onClick={onDownvoteClick}>
            <FiThumbsDown />
            {' '}
            {downVotesBy.length}
          </button>
          <Link to={`/threads/${id}`} className="action-btn" style={{ color: 'inherit' }}>
            <FiMessageSquare />
            {' '}
            {totalComments}
          </Link>
          <span className="thread-detail-date">{postedAt(createdAt)}</span>
        </div>
        <div className="thread-author">
          <span className="thread-detail-date" style={{ marginRight: '8px' }}>Dibuat oleh</span>
          <img src={user.avatar} alt={user.name} className="avatar" />
          <span>{user.name}</span>
        </div>
      </div>
    </div>
  );
}

const userShape = {
  name: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
};

const threadItemShape = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  totalComments: PropTypes.number.isRequired,
  user: PropTypes.shape(userShape).isRequired,
};

ThreadItem.propTypes = {
  ...threadItemShape,
  authUser: PropTypes.string,
  upvote: PropTypes.func.isRequired,
  downvote: PropTypes.func.isRequired,
};

export { threadItemShape };
export default ThreadItem;
