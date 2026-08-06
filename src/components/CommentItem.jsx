import React from 'react';
import PropTypes from 'prop-types';
import { FiThumbsUp, FiThumbsDown } from 'react-icons/fi';
import parse from 'html-react-parser';
import { postedAt } from '../utils/postedAt';

function CommentItem({
  id,
  content,
  createdAt,
  owner,
  upVotesBy,
  downVotesBy,
  authUser,
  upvoteComment,
  downvoteComment,
}) {
  const isUpvoted = authUser && upVotesBy.includes(authUser);
  const isDownvoted = authUser && downVotesBy.includes(authUser);

  return (
    <div className="comment-item">
      <div className="comment-header">
        <div className="comment-author">
          <img src={owner.avatar} alt={owner.name} className="avatar" />
          <span className="thread-detail-name">{owner.name}</span>
        </div>
        <span className="thread-detail-date">{postedAt(createdAt)}</span>
      </div>

      <div className="comment-body">
        {parse(content)}
      </div>

      <div className="thread-actions">
        <button type="button" className={`action-btn upvote ${isUpvoted ? 'active' : ''}`} onClick={() => upvoteComment(id)}>
          <FiThumbsUp />
          {' '}
          {upVotesBy.length}
        </button>
        <button type="button" className={`action-btn downvote ${isDownvoted ? 'active' : ''}`} onClick={() => downvoteComment(id)}>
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

const commentItemShape = {
  id: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  owner: PropTypes.shape(ownerShape).isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
};

CommentItem.propTypes = {
  ...commentItemShape,
  authUser: PropTypes.string,
  upvoteComment: PropTypes.func.isRequired,
  downvoteComment: PropTypes.func.isRequired,
};

export { commentItemShape };
export default CommentItem;
