import React from 'react';
import CommentItem from './CommentItem';

export default {
  title: 'Components/CommentItem',
  component: CommentItem,
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', backgroundColor: '#f4f4f4' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    upvoteComment: { action: 'upvoteComment' },
    downvoteComment: { action: 'downvoteComment' },
  },
};

function Template(args) {
  return <CommentItem {...args} />;
}

export const Default = Template.bind({});
Default.args = {
  id: 'comment-1',
  content: '<p>Saya sangat setuju dengan pendapat ini!</p>',
  createdAt: '2023-01-01T11:00:00.000Z',
  owner: {
    id: 'user-1',
    name: 'Jane Doe',
    avatar: 'https://ui-avatars.com/api/?name=Jane+Doe&background=random',
  },
  upVotesBy: ['user-2'],
  downVotesBy: [],
  authUser: 'user-3',
};

export const Upvoted = Template.bind({});
Upvoted.args = {
  ...Default.args,
  upVotesBy: ['user-3', 'user-2'], // authUser is in upVotesBy
};
