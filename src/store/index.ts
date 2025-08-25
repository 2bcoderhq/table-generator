// Export store configuration and types
export { store } from './store';
export type { RootState, AppDispatch } from './store';

// Export all actions from slices
export {
  addTable,
  copyTable,
  updateCell,
  toggleForm,
  showForm,
  hideForm,
  selectTable,
  clearSelection,
} from './slices';
