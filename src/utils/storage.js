import { seedUsers } from '../data/users';
import { seedStartups } from '../data/startups';
import { seedInvestors } from '../data/investors';
import { seedConversations, seedMessages } from '../data/messages';
import { seedNotifications } from '../data/notifications';
import { seedInvestmentRequests } from '../data/investments';
import { seedMeetings } from '../data/meetings';
import { seedActivities } from '../data/activities';

const STORAGE_KEY = 'ventureconnect_state_v1';
const AUTH_KEY = 'ventureconnect_auth_session_v1';

/**
 * Initialize application state from seed data if not present in localStorage
 */
export const initializeStorage = () => {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      const initialState = {
        users: seedUsers,
        startups: seedStartups,
        investors: seedInvestors,
        conversations: seedConversations,
        messages: seedMessages,
        notifications: seedNotifications,
        investmentRequests: seedInvestmentRequests,
        meetings: seedMeetings,
        activities: seedActivities,
        savedStartupIds: [1, 4],
        comparedStartupIds: [1, 2]
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
      return initialState;
    }
    const parsed = JSON.parse(existing);
    if (!Array.isArray(parsed.comparedStartupIds)) {
      parsed.comparedStartupIds = [1, 2];
    }
    return parsed;
  } catch (error) {
    console.error('Error initializing storage:', error);
    return {
      users: seedUsers,
      startups: seedStartups,
      investors: seedInvestors,
      conversations: seedConversations,
      messages: seedMessages,
      notifications: seedNotifications,
      investmentRequests: seedInvestmentRequests,
      meetings: seedMeetings,
      activities: seedActivities,
      savedStartupIds: [1, 4],
      comparedStartupIds: [1, 2]
    };
  }
};

/**
 * Save updated application state to localStorage
 */
export const saveAppState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving app state to localStorage:', error);
  }
};

/**
 * Get active auth session user
 */
export const getStoredAuthUser = () => {
  try {
    const session = localStorage.getItem(AUTH_KEY);
    return session ? JSON.parse(session) : null;
  } catch (error) {
    return null;
  }
};

/**
 * Set active auth session user
 */
export const setStoredAuthUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  } catch (error) {
    console.error('Error updating auth session:', error);
  }
};
