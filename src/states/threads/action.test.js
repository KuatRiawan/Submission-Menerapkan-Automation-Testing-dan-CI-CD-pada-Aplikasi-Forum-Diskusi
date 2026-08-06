import {
  describe, beforeEach, afterEach, it, vi, expect,
} from 'vitest';
import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import {
  asyncAddThread,
  addThreadActionCreator,
  asyncToggleUpVoteThread,
  toggleUpVoteThreadActionCreator,
  toggleNeutralVoteThreadActionCreator,
} from './action';

/**
 * skenario test untuk threads action thunks
 *
 * - asyncAddThread thunk
 *  - should dispatch action correctly when data fetching success
 *  - should dispatch action and call alert correctly when data fetching failed
 * 
 * - asyncToggleUpVoteThread thunk
 *  - should dispatch action correctly when upvote success
 *  - should dispatch action and call alert correctly when upvote failed (rollback vote)
 */

const fakeThreadResponse = {
  id: 'thread-1',
  title: 'Thread Pertama',
  body: 'Ini adalah thread pertama',
  category: 'General',
  createdAt: '2022-09-22T10:06:55.588Z',
  ownerId: 'users-1',
  upVotesBy: [],
  downVotesBy: [],
  totalComments: 0,
};

const fakeErrorResponse = new Error('Ups, something went wrong');

describe('threads action thunks', () => {
  beforeEach(() => {
    api._createThread = api.createThread;
    api._upVoteThread = api.upVoteThread;
  });

  afterEach(() => {
    api.createThread = api._createThread;
    api.upVoteThread = api._upVoteThread;
    delete api._createThread;
    delete api._upVoteThread;
  });

  describe('asyncAddThread thunk', () => {
    it('should dispatch action correctly when data fetching success', async () => {
      // arrange
      api.createThread = () => Promise.resolve(fakeThreadResponse);
      const dispatch = vi.fn();

      // action
      await asyncAddThread({ title: 'Thread Pertama', body: 'Ini adalah thread pertama', category: 'General' })(dispatch);

      // assert
      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(dispatch).toHaveBeenCalledWith(addThreadActionCreator(fakeThreadResponse));
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });

    it('should dispatch action and call alert correctly when data fetching failed', async () => {
      // arrange
      api.createThread = () => Promise.reject(fakeErrorResponse);
      const dispatch = vi.fn();
      window.alert = vi.fn();

      // action
      await asyncAddThread({ title: 'Thread Pertama', body: 'Ini adalah thread pertama', category: 'General' })(dispatch);

      // assert
      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
      expect(window.alert).toHaveBeenCalledWith(fakeErrorResponse.message);
    });
  });

  describe('asyncToggleUpVoteThread thunk', () => {
    it('should dispatch action correctly when upvote success', async () => {
      // arrange
      api.upVoteThread = () => Promise.resolve();
      const dispatch = vi.fn();
      const getState = () => ({ authUser: { id: 'users-1' } });

      // action
      await asyncToggleUpVoteThread('thread-1')(dispatch, getState);

      // assert
      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(dispatch).toHaveBeenCalledWith(toggleUpVoteThreadActionCreator({ threadId: 'thread-1', userId: 'users-1' }));
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });

    it('should dispatch action and call alert correctly when upvote failed', async () => {
      // arrange
      api.upVoteThread = () => Promise.reject(fakeErrorResponse);
      const dispatch = vi.fn();
      const getState = () => ({ authUser: { id: 'users-1' } });
      window.alert = vi.fn();

      // action
      await asyncToggleUpVoteThread('thread-1')(dispatch, getState);

      // assert
      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(dispatch).toHaveBeenCalledWith(toggleUpVoteThreadActionCreator({ threadId: 'thread-1', userId: 'users-1' }));
      expect(window.alert).toHaveBeenCalledWith(fakeErrorResponse.message);
      expect(dispatch).toHaveBeenCalledWith(toggleNeutralVoteThreadActionCreator({ threadId: 'thread-1', userId: 'users-1' }));
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });
  });
});
