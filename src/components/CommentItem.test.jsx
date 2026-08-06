import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CommentItem from './CommentItem';

/**
 * skenario testing untuk CommentItem component
 *
 * - CommentItem component
 *   - should render comment details correctly
 *   - should call upvoteComment function when upvote button is clicked
 */

const fakeComment = {
  id: 'comment-1',
  content: 'Ini adalah isi komentar yang keren',
  createdAt: '2022-09-22T10:06:55.588Z',
  owner: {
    id: 'user-1',
    name: 'John Doe',
    avatar: 'https://generated-image-url.jpg',
  },
  upVotesBy: [],
  downVotesBy: [],
};

describe('CommentItem component', () => {
  it('should render comment details correctly', () => {
    // arrange
    render(
      <CommentItem
        {...fakeComment}
        authUser="user-2"
        upvoteComment={() => {}}
        downvoteComment={() => {}}
      />,
    );

    // assert
    expect(screen.getByText('Ini adalah isi komentar yang keren')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('should call upvoteComment function when upvote button is clicked', async () => {
    // arrange
    const mockUpvoteComment = vi.fn();
    render(
      <CommentItem
        {...fakeComment}
        authUser="user-2"
        upvoteComment={mockUpvoteComment}
        downvoteComment={() => {}}
      />,
    );
    const buttons = screen.getAllByRole('button');
    const upvoteButton = buttons[0]; // first button

    // action
    await userEvent.click(upvoteButton);

    // assert
    expect(mockUpvoteComment).toHaveBeenCalledWith('comment-1');
  });
});
