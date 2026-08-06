import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  asyncReceiveThreadDetail,
  asyncToggleUpVoteThreadDetail,
  asyncToggleDownVoteThreadDetail,
  asyncAddComment,
  asyncToggleUpVoteComment,
  asyncToggleDownVoteComment,
} from '../states/threadDetail/action';
import ThreadDetail from '../components/ThreadDetail';
import CommentList from '../components/CommentList';
import CommentInput from '../components/CommentInput';

function DetailPage() {
  const { id } = useParams();
  const { threadDetail = null, authUser } = useSelector((states) => states);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncReceiveThreadDetail(id));
  }, [id, dispatch]);

  if (!threadDetail) {
    return null; // Will show LoadingBar on top
  }

  const onUpvoteThreadDetail = () => {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberikan upvote.');
      return;
    }
    dispatch(asyncToggleUpVoteThreadDetail());
  };

  const onDownvoteThreadDetail = () => {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberikan downvote.');
      return;
    }
    dispatch(asyncToggleDownVoteThreadDetail());
  };

  const onUpvoteComment = (commentId) => {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberikan upvote.');
      return;
    }
    dispatch(asyncToggleUpVoteComment(commentId));
  };

  const onDownvoteComment = (commentId) => {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberikan downvote.');
      return;
    }
    dispatch(asyncToggleDownVoteComment(commentId));
  };

  const onAddComment = (content) => {
    dispatch(asyncAddComment({ content }));
  };

  return (
    <section className="detail-page">
      <ThreadDetail
        {...threadDetail}
        authUser={authUser ? authUser.id : null}
        upvoteThreadDetail={onUpvoteThreadDetail}
        downvoteThreadDetail={onDownvoteThreadDetail}
      />

      <div className="comments-section">
        <h3>
          Komentar (
          {threadDetail.comments.length}
          )
        </h3>

        {authUser ? (
          <CommentInput addComment={onAddComment} />
        ) : (
          <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
            <a href="/login" style={{ textDecoration: 'underline' }}>Login</a>
            {' '}
            untuk memberikan komentar.
          </p>
        )}

        <CommentList
          comments={threadDetail.comments}
          authUser={authUser ? authUser.id : null}
          upvoteComment={onUpvoteComment}
          downvoteComment={onDownvoteComment}
        />
      </div>
    </section>
  );
}

export default DetailPage;
