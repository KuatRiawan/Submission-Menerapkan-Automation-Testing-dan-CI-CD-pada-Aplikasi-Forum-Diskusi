import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { asyncRegisterUser } from '../states/users/action';
import useInput from '../hooks/useInput';

function RegisterPage() {
  const [name, handleNameChange] = useInput('');
  const [email, handleEmailChange] = useInput('');
  const [password, handlePasswordChange] = useInput('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      await dispatch(asyncRegisterUser({ name, email, password }));
      navigate('/login');
    } catch (error) {
      // Error is handled in action, but component can catch it too
    }
  };

  return (
    <section className="form-container">
      <h2>Mendaftar Akun</h2>
      <form onSubmit={onSubmit}>
        <div className="input-group">
          <label htmlFor="name">Nama Lengkap</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="John Doe"
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="nama@email.com"
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="********"
            required
          />
        </div>
        <button type="submit" className="btn-submit">Daftar</button>
      </form>
      <div className="form-footer">
        Sudah punya akun?
        {' '}
        <Link to="/login">Login di sini</Link>
        .
      </div>
    </section>
  );
}

export default RegisterPage;
