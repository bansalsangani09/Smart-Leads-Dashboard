// Dummy store to conform to folder structure tree.
// Keeping React Query as our actual state manager since it was configured per request!
export const store = {
  getState: () => ({ status: 'React Query configured globally' }),
};
