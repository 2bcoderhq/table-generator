import { describe, it, expect, beforeEach } from 'vitest';
import uiReducer, { toggleForm, showForm, hideForm, selectTable, clearSelection } from '../uiSlice';
import type { UIState } from '../../../types/store.types';

describe('uiSlice', () => {
  let initialState: UIState;

  beforeEach(() => {
    initialState = {
      isFormVisible: false,
      selectedTableId: null,
    };
  });

  describe('toggleForm', () => {
    it('should toggle form visibility from false to true', () => {
      const action = toggleForm();
      const newState = uiReducer(initialState, action);

      expect(newState.isFormVisible).toBe(true);
      expect(newState.selectedTableId).toBe(null); // Should not change
    });

    it('should toggle form visibility from true to false', () => {
      const stateWithFormVisible = { ...initialState, isFormVisible: true };
      const action = toggleForm();
      const newState = uiReducer(stateWithFormVisible, action);

      expect(newState.isFormVisible).toBe(false);
    });
  });

  describe('showForm', () => {
    it('should set form visibility to true', () => {
      const action = showForm();
      const newState = uiReducer(initialState, action);

      expect(newState.isFormVisible).toBe(true);
      expect(newState.selectedTableId).toBe(null); // Should not change
    });

    it('should keep form visibility true if already true', () => {
      const stateWithFormVisible = { ...initialState, isFormVisible: true };
      const action = showForm();
      const newState = uiReducer(stateWithFormVisible, action);

      expect(newState.isFormVisible).toBe(true);
    });
  });

  describe('hideForm', () => {
    it('should set form visibility to false', () => {
      const stateWithFormVisible = { ...initialState, isFormVisible: true };
      const action = hideForm();
      const newState = uiReducer(stateWithFormVisible, action);

      expect(newState.isFormVisible).toBe(false);
      expect(newState.selectedTableId).toBe(null); // Should not change
    });

    it('should keep form visibility false if already false', () => {
      const action = hideForm();
      const newState = uiReducer(initialState, action);

      expect(newState.isFormVisible).toBe(false);
    });
  });

  describe('selectTable', () => {
    it('should set selected table ID', () => {
      const tableId = 'table-123';
      const action = selectTable({ tableId });
      const newState = uiReducer(initialState, action);

      expect(newState.selectedTableId).toBe(tableId);
      expect(newState.isFormVisible).toBe(false); // Should not change
    });

    it('should update selected table ID when changing selection', () => {
      const stateWithSelection = { ...initialState, selectedTableId: 'table-123' };
      const newTableId = 'table-456';
      const action = selectTable({ tableId: newTableId });
      const newState = uiReducer(stateWithSelection, action);

      expect(newState.selectedTableId).toBe(newTableId);
    });
  });

  describe('clearSelection', () => {
    it('should clear selected table ID', () => {
      const stateWithSelection = { ...initialState, selectedTableId: 'table-123' };
      const action = clearSelection();
      const newState = uiReducer(stateWithSelection, action);

      expect(newState.selectedTableId).toBe(null);
      expect(newState.isFormVisible).toBe(false); // Should not change
    });

    it('should keep selection null if already null', () => {
      const action = clearSelection();
      const newState = uiReducer(initialState, action);

      expect(newState.selectedTableId).toBe(null);
    });
  });

  describe('multiple actions', () => {
    it('should handle multiple actions correctly', () => {
      let state = initialState;

      // Show form
      state = uiReducer(state, showForm());
      expect(state.isFormVisible).toBe(true);

      // Select table
      state = uiReducer(state, selectTable({ tableId: 'table-123' }));
      expect(state.selectedTableId).toBe('table-123');
      expect(state.isFormVisible).toBe(true); // Should remain true

      // Hide form
      state = uiReducer(state, hideForm());
      expect(state.isFormVisible).toBe(false);
      expect(state.selectedTableId).toBe('table-123'); // Should remain selected

      // Clear selection
      state = uiReducer(state, clearSelection());
      expect(state.selectedTableId).toBe(null);
      expect(state.isFormVisible).toBe(false); // Should remain false
    });
  });
});