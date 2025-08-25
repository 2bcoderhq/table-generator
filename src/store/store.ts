import { configureStore } from '@reduxjs/toolkit';

// Store configuration - slices will be added in later tasks
export const store = configureStore({
  reducer: {
    // Reducers will be added in task 3
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
