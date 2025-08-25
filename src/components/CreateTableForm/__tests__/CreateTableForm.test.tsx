import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import CreateTableForm from '../CreateTableForm';
import tablesReducer from '../../../store/slices/tablesSlice';
import uiReducer from '../../../store/slices/uiSlice';

const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      tables: tablesReducer,
      ui: uiReducer,
    },
    preloadedState: {
      tables: { items: [], nextId: 1 },
      ui: { isFormVisible: true, selectedTableId: null },
      ...initialState,
    },
  });
};

const renderWithStore = (component: React.ReactElement, store = createTestStore()) => {
  return {
    ...render(<Provider store={store}>{component}</Provider>),
    store,
  };
};

describe('CreateTableForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders the form with all required fields', () => {
      renderWithStore(<CreateTableForm />);

      expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Surname')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Age')).toBeInTheDocument();
      expect(screen.getByRole('combobox')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
    });

    it('renders with default values', () => {
      renderWithStore(<CreateTableForm />);

      const nameInput = screen.getByPlaceholderText('Name');
      const surnameInput = screen.getByPlaceholderText('Surname');
      const ageInput = screen.getByPlaceholderText('Age');
      const citySelect = screen.getByRole('combobox');

      expect(nameInput).toHaveValue('');
      expect(surnameInput).toHaveValue('');
      expect(ageInput).toHaveValue(null);
      expect(citySelect).toHaveValue('');
    });

    it('renders city dropdown with options', () => {
      renderWithStore(<CreateTableForm />);

      const citySelect = screen.getByRole('combobox');
      expect(citySelect).toBeInTheDocument();
      
      expect(screen.getByRole('option', { name: 'City' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'New York' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'London' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Paris' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Tokyo' })).toBeInTheDocument();
    });
  });

  describe('Form Interaction', () => {
    it('allows typing in name field', async () => {
      const user = userEvent.setup();
      renderWithStore(<CreateTableForm />);

      const nameInput = screen.getByPlaceholderText('Name');
      await user.type(nameInput, 'John');

      expect(nameInput).toHaveValue('John');
    });

    it('allows typing in surname field', async () => {
      const user = userEvent.setup();
      renderWithStore(<CreateTableForm />);

      const surnameInput = screen.getByPlaceholderText('Surname');
      await user.type(surnameInput, 'Doe');

      expect(surnameInput).toHaveValue('Doe');
    });

    it('allows typing in age field', async () => {
      const user = userEvent.setup();
      renderWithStore(<CreateTableForm />);

      const ageInput = screen.getByPlaceholderText('Age');
      await user.type(ageInput, '25');

      expect(ageInput).toHaveValue(25);
    });

    it('allows selecting city from dropdown', async () => {
      const user = userEvent.setup();
      renderWithStore(<CreateTableForm />);

      const citySelect = screen.getByRole('combobox');
      await user.selectOptions(citySelect, 'New York');

      expect(citySelect).toHaveValue('New York');
    });
  });

  describe('Form Submission', () => {
    it('calls onSubmit prop when provided', async () => {
      const user = userEvent.setup();
      const mockOnSubmit = vi.fn();
      renderWithStore(<CreateTableForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /add/i });
      await user.click(submitButton);

      expect(mockOnSubmit).toHaveBeenCalledWith({
        name: 'Sample Table',
        columns: [
          { name: 'Name', type: 'text' },
          { name: 'Surname', type: 'text' },
          { name: 'Age', type: 'number' },
          { name: 'City', type: 'select', options: ['New York', 'London', 'Paris', 'Tokyo'] },
        ],
        initialRows: 1,
        initialData: [
          {
            name: '',
            surname: '',
            age: '',
            city: '',
          },
        ],
      });
    });

    it('dispatches addTable action on form submission', async () => {
      const user = userEvent.setup();
      const store = createTestStore();
      const dispatchSpy = vi.spyOn(store, 'dispatch');

      renderWithStore(<CreateTableForm />, store);

      const submitButton = screen.getByRole('button', { name: /add/i });
      await user.click(submitButton);

      expect(dispatchSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'tables/addTable',
          payload: {
            name: 'Sample Table',
            columns: [
              { name: 'Name', type: 'text' },
              { name: 'Surname', type: 'text' },
              { name: 'Age', type: 'number' },
              { name: 'City', type: 'select', options: ['New York', 'London', 'Paris', 'Tokyo'] },
            ],
            initialRows: 1,
            initialData: [
              {
                name: '',
                surname: '',
                age: '',
                city: '',
              },
            ],
          },
        })
      );
    });

    it('dispatches hideForm action on form submission', async () => {
      const user = userEvent.setup();
      const store = createTestStore();
      const dispatchSpy = vi.spyOn(store, 'dispatch');

      renderWithStore(<CreateTableForm />, store);

      const submitButton = screen.getByRole('button', { name: /add/i });
      await user.click(submitButton);

      expect(dispatchSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'ui/hideForm',
        })
      );
    });

    it('resets form after submission', async () => {
      const user = userEvent.setup();
      renderWithStore(<CreateTableForm />);

      const nameInput = screen.getByPlaceholderText('Name');
      const surnameInput = screen.getByPlaceholderText('Surname');
      
      await user.type(nameInput, 'John');
      await user.type(surnameInput, 'Doe');

      const submitButton = screen.getByRole('button', { name: /add/i });
      await user.click(submitButton);

      expect(nameInput).toHaveValue('');
      expect(surnameInput).toHaveValue('');
    });
  });
});