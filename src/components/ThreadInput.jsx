import React from 'react';
import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';

function ThreadInput({ addThread }) {
  const [title, handleTitleChange, setTitle] = useInput('');
  const [category, handleCategoryChange, setCategory] = useInput('');
  const [body, handleBodyChange, setBody] = useInput('');

  const onSubmit = (event) => {
    event.preventDefault();
    if (title.trim() && body.trim()) {
      addThread({ title, category, body });
      setTitle('');
      setCategory('');
      setBody('');
    }
  };

  return (
    <form className="form-container" style={{ margin: '0 0 2rem 0', maxWidth: '100%' }} onSubmit={onSubmit}>
      <h2>Buat Thread Baru</h2>
      <div className="input-group">
        <label htmlFor="title">Judul</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Judul thread"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="category">Kategori (Opsional)</label>
        <input
          id="category"
          type="text"
          value={category}
          onChange={handleCategoryChange}
          placeholder="Kategori"
        />
      </div>
      <div className="input-group">
        <label htmlFor="body">Isi Thread</label>
        <textarea
          id="body"
          value={body}
          onChange={handleBodyChange}
          placeholder="Apa yang ingin Anda diskusikan?"
          style={{ minHeight: '150px' }}
          required
        />
      </div>
      <button type="submit" className="btn-submit" disabled={!title.trim() || !body.trim()}>
        Buat Thread
      </button>
    </form>
  );
}

ThreadInput.propTypes = {
  addThread: PropTypes.func.isRequired,
};

export default ThreadInput;
