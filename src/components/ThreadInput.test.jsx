import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThreadInput from './ThreadInput';

/**
 * skenario testing untuk ThreadInput component
 *
 * - ThreadInput component
 *   - should handle title typing correctly
 *   - should handle category typing correctly
 *   - should handle body typing correctly
 *   - should call addThread function when Create button is clicked
 */

describe('ThreadInput component', () => {
  it('should handle title typing correctly', async () => {
    // arrange
    render(<ThreadInput addThread={() => {}} />);
    const titleInput = screen.getByPlaceholderText('Judul thread');

    // action
    await userEvent.type(titleInput, 'Sebuah Judul');

    // assert
    expect(titleInput).toHaveValue('Sebuah Judul');
  });

  it('should handle category typing correctly', async () => {
    // arrange
    render(<ThreadInput addThread={() => {}} />);
    const categoryInput = screen.getByPlaceholderText('Kategori');

    // action
    await userEvent.type(categoryInput, 'Testing');

    // assert
    expect(categoryInput).toHaveValue('Testing');
  });

  it('should handle body typing correctly', async () => {
    // arrange
    render(<ThreadInput addThread={() => {}} />);
    const bodyInput = screen.getByPlaceholderText('Apa yang ingin Anda diskusikan?');

    // action
    await userEvent.type(bodyInput, 'Ini adalah isi konten');

    // assert
    expect(bodyInput).toHaveValue('Ini adalah isi konten');
  });

  it('should call addThread function when Create button is clicked', async () => {
    // arrange
    const mockAddThread = vi.fn();
    render(<ThreadInput addThread={mockAddThread} />);
    
    const titleInput = screen.getByPlaceholderText('Judul thread');
    await userEvent.type(titleInput, 'Judul Test');
    
    const bodyInput = screen.getByPlaceholderText('Apa yang ingin Anda diskusikan?');
    await userEvent.type(bodyInput, 'Isi Test');
    
    const submitButton = screen.getByRole('button', { name: 'Buat Thread' });

    // action
    await userEvent.click(submitButton);

    // assert
    expect(mockAddThread).toHaveBeenCalledWith({
      title: 'Judul Test',
      category: '',
      body: 'Isi Test',
    });
  });
});
