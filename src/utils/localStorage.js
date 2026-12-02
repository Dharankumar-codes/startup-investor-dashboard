const SAVED_STARTUPS_KEY = 'startup_investor_saved_ids';

/**
 * Retrieve array of saved startup IDs from localStorage
 * @returns {number[]} Array of startup IDs
 */
export const getSavedStartupIds = () => {
  try {
    const data = localStorage.getItem(SAVED_STARTUPS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading saved startups from localStorage:', error);
    return [];
  }
};

/**
 * Toggle a startup ID in localStorage (save if absent, remove if present)
 * @param {number} id Startup ID
 * @returns {boolean} New saved state (true if now saved, false if unsaved)
 */
export const toggleSaveStartupId = (id) => {
  try {
    const current = getSavedStartupIds();
    const numericId = Number(id);
    let updated;
    let isSavedNow;

    if (current.includes(numericId)) {
      updated = current.filter((item) => item !== numericId);
      isSavedNow = false;
    } else {
      updated = [...current, numericId];
      isSavedNow = true;
    }

    localStorage.setItem(SAVED_STARTUPS_KEY, JSON.stringify(updated));
    // Dispatch custom event so listeners can update state instantly across components
    window.dispatchEvent(new Event('savedStartupsChanged'));
    return isSavedNow;
  } catch (error) {
    console.error('Error updating saved startups in localStorage:', error);
    return false;
  }
};

/**
 * Check if a startup ID is saved
 * @param {number} id Startup ID
 * @returns {boolean}
 */
export const isStartupSaved = (id) => {
  const current = getSavedStartupIds();
  return current.includes(Number(id));
};

/**
 * Clear all saved startups
 */
export const clearAllSavedStartups = () => {
  try {
    localStorage.removeItem(SAVED_STARTUPS_KEY);
    window.dispatchEvent(new Event('savedStartupsChanged'));
  } catch (error) {
    console.error('Error clearing saved startups:', error);
  }
};
