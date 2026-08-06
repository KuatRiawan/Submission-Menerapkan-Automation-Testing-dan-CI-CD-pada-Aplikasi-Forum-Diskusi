import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import ThreadItem from './ThreadItem';

export default {
  title: 'Components/ThreadItem',
  component: ThreadItem,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ padding: '2rem', backgroundColor: '#f4f4f4' }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  argTypes: {
    upvote: { action: 'upvote' },
    downvote: { action: 'downvote' },
  },
};

function Template(args) {
  return <ThreadItem {...args} />;
}

export const Default = Template.bind({});
Default.args = {
  id: 'thread-1',
  title: 'Kenapa React sangat populer?',
  body: '<p>React sangat populer karena kemudahan penggunaannya dan ekosistem yang luas.</p>',
  category: 'react',
  createdAt: '2023-01-01T10:00:00.000Z',
  upVotesBy: ['user-2', 'user-3'],
  downVotesBy: [],
  totalComments: 12,
  user: {
    name: 'John Doe',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random',
  },
  authUser: 'user-1',
};

export const Upvoted = Template.bind({});
Upvoted.args = {
  ...Default.args,
  upVotesBy: ['user-1', 'user-2', 'user-3'], // authUser is in upVotesBy
};

export const Downvoted = Template.bind({});
Downvoted.args = {
  ...Default.args,
  downVotesBy: ['user-1'], // authUser is in downVotesBy
};
