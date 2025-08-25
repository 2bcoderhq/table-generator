import { configureStore } from '@reduxjs/toolkit';
import tablesReducer from './slices/tablesSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    tables: tablesReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
