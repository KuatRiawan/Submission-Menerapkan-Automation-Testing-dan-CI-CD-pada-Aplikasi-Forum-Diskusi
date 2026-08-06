import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ThreadItem from './ThreadItem';

/**
 * skenario testing untuk ThreadItem component
 *
 * - ThreadItem component
 *   - should render thread details correctly
 *   - should call upvote function when upvote button is clicked
 *   - should call downvote function when downvote button is clicked
 */

const fakeThread = {
  id: 'thread-1',
  title: 'Judul Thread',
  body: 'Isi thread ini sangat menarik',
  category: 'General',
  createdAt: '2022-09-22T10:06:55.588Z',
  upVotesBy: [],
  downVotesBy: [],
  totalComments: 5,
  user: {
    id: 'user-1',
    name: 'John Doe',
    avatar: 'https://generated-image-url.jpg',
  },
};

describe('ThreadItem component', () => {
  it('should render thread details correctly', () => {
    // arrange
    render(
      <MemoryRouter>
        <ThreadItem {...fakeThread} authUser="user-2" upvote={() => {}} downvote={() => {}} />
      </MemoryRouter>,
    );

    // assert
    expect(screen.getByText('Judul Thread')).toBeInTheDocument();
    expect(screen.getByText('Isi thread ini sangat menarik')).toBeInTheDocument();
    expect(screen.getByText('#General')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('should call upvote function when upvote button is clicked', async () => {
    // arrange
    const mockUpvote = vi.fn();
    render(
      <MemoryRouter>
        <ThreadItem {...fakeThread} authUser="user-2" upvote={mockUpvote} downvote={() => {}} />
      </MemoryRouter>,
    );
    // Find the button inside .thread-actions with upvote class
    // We can find by selecting the button that has the upvote icon,
    // but a safer way is to find the button where we passed the click handler
    const buttons = screen.getAllByRole('button');
    const upvoteButton = buttons[0]; // the first button is upvote in ThreadItem

    // action
    await userEvent.click(upvoteButton);

    // assert
    expect(mockUpvote).toHaveBeenCalledWith('thread-1');
  });

  it('should call downvote function when downvote button is clicked', async () => {
    // arrange
    const mockDownvote = vi.fn();
    render(
      <MemoryRouter>
        <ThreadItem {...fakeThread} authUser="user-2" upvote={() => {}} downvote={mockDownvote} />
      </MemoryRouter>,
    );
    const buttons = screen.getAllByRole('button');
    const downvoteButton = buttons[1]; // the second button is downvote

    // action
    await userEvent.click(downvoteButton);

    // assert
    expect(mockDownvote).toHaveBeenCalledWith('thread-1');
  });
});
