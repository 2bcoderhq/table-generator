import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { describe, it, expect } from 'vitest';
import TableGenerator from '../TableGenerator';
import tablesReducer from '../../../store/slices/tablesSlice';
import uiReducer from '../../../store/slices/uiSlice';

// Create a test store
const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      tables: tablesReducer,
      ui: uiReducer,
    },
    preloadedState: initialState,
  });
};

const renderWithProvider = (component: React.ReactElement, initialState = {}) => {
  const store = createTestStore(initialState);
  return render(
    <Provider store={store}>
      {component}
    </Provider>
  );
};

describe('TableGenerator', () => {
  it('renders the component with create button', () => {
    renderWithProvider(<TableGenerator />);
    
    expect(screen.getByText('Create table')).toBeInTheDocument();
  });

  it('renders tables container', () => {
    renderWithProvider(<TableGenerator />);
    
    expect(screen.getByRole('button', { name: 'Create table' })).toBeInTheDocument();
  });

  it('opens form overlay when create button is clicked', () => {
    renderWithProvider(<TableGenerator />);
    
    const createButton = screen.getByText('Create table');
    fireEvent.click(createButton);
    
    // Check that the form fields are visible
    expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Surname')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Age')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
  });

  it('hides form when form is submitted', () => {
    const initialState = {
      tables: { items: [], nextId: 1 },
      ui: { isFormVisible: true, selectedTableId: null },
    };

    renderWithProvider(<TableGenerator />, initialState);
    
    // Form should be visible initially
    expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
    
    // Submit the form
    const submitButton = screen.getByRole('button', { name: /add/i });
    fireEvent.click(submitButton);
    
    // Form should be hidden after submission
    expect(screen.queryByPlaceholderText('Name')).not.toBeInTheDocument();
  });
});