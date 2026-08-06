import React from 'react';
import PropTypes from 'prop-types';
import { FiThumbsUp, FiThumbsDown } from 'react-icons/fi';
import parse from 'html-react-parser';
import { postedAt } from '../utils/postedAt';

function ThreadDetail({
  id,
  title,
  body,
  category,
  createdAt,
  owner,
  upVotesBy,
  downVotesBy,
  authUser,
  upvoteThreadDetail,
  downvoteThreadDetail,
}) {
  const isUpvoted = authUser && upVotesBy.includes(authUser);
  const isDownvoted = authUser && downVotesBy.includes(authUser);

  return (
    <div className="thread-detail-container">
      <div className="thread-detail-header">
        <span className="thread-category">
          #
          {category}
        </span>
        <h2 className="thread-detail-title">{title}</h2>
      </div>

      <div className="thread-detail-author">
        <img src={owner.avatar} alt={owner.name} className="avatar" />
        <div className="thread-detail-info">
          <span className="thread-detail-name">
            Oleh
            {' '}
            {owner.name}
          </span>
          <span className="thread-detail-date">{postedAt(createdAt)}</span>
        </div>
      </div>

      <div className="thread-detail-body">
        {parse(body)}
      </div>

      <div className="thread-actions">
        <button type="button" className={`action-btn upvote ${isUpvoted ? 'active' : ''}`} onClick={() => upvoteThreadDetail(id)}>
          <FiThumbsUp />
          {' '}
          {upVotesBy.length}
        </button>
        <button type="button" className={`action-btn downvote ${isDownvoted ? 'active' : ''}`} onClick={() => downvoteThreadDetail(id)}>
          <FiThumbsDown />
          {' '}
          {downVotesBy.length}
        </button>
      </div>
    </div>
  );
}

const ownerShape = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
};

ThreadDetail.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  owner: PropTypes.shape(ownerShape).isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  authUser: PropTypes.string,
  upvoteThreadDetail: PropTypes.func.isRequired,
  downvoteThreadDetail: PropTypes.func.isRequired,
};

export default ThreadDetail;
