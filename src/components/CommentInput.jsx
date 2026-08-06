import React from 'react';
import PropTypes from 'prop-types';
import { FiSend } from 'react-icons/fi';
import useInput from '../hooks/useInput';

function CommentInput({ addComment }) {
  const [content, handleContentChange, setContent] = useInput('');

  const onSubmit = (event) => {
    event.preventDefault();
    if (content.trim()) {
      addComment(content);
      setContent('');
    }
  };

  return (
    <form className="chat-input-form" onSubmit={onSubmit}>
      <input
        type="text"
        className="chat-input"
        placeholder="Tulis komentar..."
        value={content}
        onChange={handleContentChange}
        required
      />
      <button type="submit" className="btn-send" disabled={!content.trim()} title="Kirim Komentar">
        <FiSend size={20} />
      </button>
    </form>
  );
}

CommentInput.propTypes = {
  addComment: PropTypes.func.isRequired,
};

export default CommentInput;
