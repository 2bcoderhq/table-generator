import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UIState, SelectTablePayload } from '../../types/store.types';

const initialState: UIState = {
  isFormVisible: false,
  selectedTableId: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleForm: (state) => {
      state.isFormVisible = !state.isFormVisible;
    },

    showForm: (state) => {
      state.isFormVisible = true;
    },

    hideForm: (state) => {
      state.isFormVisible = false;
    },

    selectTable: (state, action: PayloadAction<SelectTablePayload>) => {
      state.selectedTableId = action.payload.tableId;
    },

    clearSelection: (state) => {
      state.selectedTableId = null;
    },
  },
});

export const { toggleForm, showForm, hideForm, selectTable, clearSelection } = uiSlice.actions;
export default uiSlice.reducer;