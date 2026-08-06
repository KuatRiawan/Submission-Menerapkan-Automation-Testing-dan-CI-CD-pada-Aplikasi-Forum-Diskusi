import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import * as reactRedux from 'react-redux';
import LoginPage from './LoginPage';

/**
 * skenario testing untuk LoginPage
 *
 * - LoginPage component
 *   - should handle email typing correctly
 *   - should handle password typing correctly
 *   - should call dispatch function when login button is clicked
 */

vi.mock('react-redux', async () => {
  const actual = await vi.importActual('react-redux');
  return {
    ...actual,
    useDispatch: vi.fn(),
  };
});

describe('LoginPage component', () => {
  it('should handle email typing correctly', async () => {
    // arrange
    vi.mocked(reactRedux.useDispatch).mockReturnValue(vi.fn());
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );
    const emailInput = screen.getByPlaceholderText('nama@email.com');

    // action
    await userEvent.type(emailInput, 'test@example.com');

    // assert
    expect(emailInput).toHaveValue('test@example.com');
  });

  it('should handle password typing correctly', async () => {
    // arrange
    vi.mocked(reactRedux.useDispatch).mockReturnValue(vi.fn());
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );
    const passwordInput = screen.getByPlaceholderText('********');

    // action
    await userEvent.type(passwordInput, 'passwordtest');

    // assert
    expect(passwordInput).toHaveValue('passwordtest');
  });

  it('should call dispatch function when login button is clicked', async () => {
    // arrange
    const mockDispatch = vi.fn();
    vi.mocked(reactRedux.useDispatch).mockReturnValue(mockDispatch);
    
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );
    const emailInput = screen.getByPlaceholderText('nama@email.com');
    await userEvent.type(emailInput, 'test@example.com');
    const passwordInput = screen.getByPlaceholderText('********');
    await userEvent.type(passwordInput, 'passwordtest');
    
    const loginButton = screen.getByRole('button', { name: 'Log In' });

    // action
    await userEvent.click(loginButton);

    // assert
    expect(mockDispatch).toHaveBeenCalled();
  });
});
