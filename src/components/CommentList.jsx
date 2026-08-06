import React from 'react';
import PropTypes from 'prop-types';
import CommentItem, { commentItemShape } from './CommentItem';

function CommentList({
  comments, authUser, upvoteComment, downvoteComment,
}) {
  if (comments.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '2rem 1rem' }}>
        <p>No comments yet. Be the first to reply!</p>
      </div>
    );
  }

  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          {...comment}
          authUser={authUser}
          upvoteComment={upvoteComment}
          downvoteComment={downvoteComment}
        />
      ))}
    </div>
  );
}

CommentList.propTypes = {
  comments: PropTypes.arrayOf(PropTypes.shape(commentItemShape)).isRequired,
  authUser: PropTypes.string,
  upvoteComment: PropTypes.func.isRequired,
  downvoteComment: PropTypes.func.isRequired,
};

export default CommentList;
