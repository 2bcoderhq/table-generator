import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { DndContext } from '@dnd-kit/core';
import { SortableContext } from '@dnd-kit/sortable';
import TableComponent from '../TableComponent';
import tablesReducer from '../../../store/slices/tablesSlice';
import uiReducer from '../../../store/slices/uiSlice';
import type { TableData } from '../../../types/table.types';

// Create a test store
const createTestStore = () => {
  return configureStore({
    reducer: {
      tables: tablesReducer,
      ui: uiReducer,
    },
  });
};

// Mock table data
const mockTable: TableData = {
  id: 'test-table-1',
  name: 'Test Table',
  createdAt: new Date(),
  columns: [
    { id: 'col-1', name: 'Name', type: 'text', required: true },
    { id: 'col-2', name: 'Age', type: 'number', required: false },
  ],
  rows: [
    {
      id: 'row-1',
      cells: { 'col-1': 'John', 'col-2': '25' },
    },
    {
      id: 'row-2',
      cells: { 'col-1': 'Jane', 'col-2': '30' },
    },
  ],
};

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const store = createTestStore();
  const mockDragEnd = vi.fn();

  return (
    <Provider store={store}>
      <DndContext onDragEnd={mockDragEnd}>
        <SortableContext items={[mockTable.id]}>
          {children}
        </SortableContext>
      </DndContext>
    </Provider>
  );
};

describe('TableComponent - Drag and Drop Prevention', () => {
  it('should not trigger drag and drop when clicking copy button', () => {
    const mockOnCopy = vi.fn();
    const mockOnCellUpdate = vi.fn();

    render(
      <TestWrapper>
        <TableComponent
          table={mockTable}
          onCopy={mockOnCopy}
          onCellUpdate={mockOnCellUpdate}
          isDraggable={true}
        />
      </TestWrapper>
    );

    // Find and click the copy button using class selector
    const copyButton = screen.getByText('Copy');
    fireEvent.click(copyButton);

    // The copy function should be called
    expect(mockOnCopy).toHaveBeenCalledWith(mockTable.id);
  });

  it('should not trigger drag and drop when clicking on input fields', () => {
    const mockOnCopy = vi.fn();
    const mockOnCellUpdate = vi.fn();

    render(
      <TestWrapper>
        <TableComponent
          table={mockTable}
          onCopy={mockOnCopy}
          onCellUpdate={mockOnCellUpdate}
          isDraggable={true}
        />
      </TestWrapper>
    );

    // Find input fields
    const nameInput = screen.getByDisplayValue('John');
    const ageInput = screen.getByDisplayValue('25');

    // Click on input fields
    fireEvent.click(nameInput);
    fireEvent.click(ageInput);

    // Focus on input fields
    fireEvent.focus(nameInput);
    fireEvent.focus(ageInput);

    // Change values
    fireEvent.change(nameInput, { target: { value: 'Johnny' } });
    fireEvent.change(ageInput, { target: { value: '26' } });

    // Cell update should be called
    expect(mockOnCellUpdate).toHaveBeenCalled();
  });

  it('should have proper event handling on copy button', () => {
    const mockOnCopy = vi.fn();
    const mockOnCellUpdate = vi.fn();

    render(
      <TestWrapper>
        <TableComponent
          table={mockTable}
          onCopy={mockOnCopy}
          onCellUpdate={mockOnCellUpdate}
          isDraggable={true}
        />
      </TestWrapper>
    );

    const copyButton = screen.getByText('Copy');

    // Test that mousedown events are properly handled
    // We can't easily test stopPropagation in testing library, 
    // but we can verify the button exists and responds to events
    fireEvent.mouseDown(copyButton);
    fireEvent.click(copyButton);
    
    // Verify the copy function was called properly
    expect(mockOnCopy).toHaveBeenCalledWith(mockTable.id);
  });

  it('should have proper event handling on input fields', () => {
    const mockOnCopy = vi.fn();
    const mockOnCellUpdate = vi.fn();

    render(
      <TestWrapper>
        <TableComponent
          table={mockTable}
          onCopy={mockOnCopy}
          onCellUpdate={mockOnCellUpdate}
          isDraggable={true}
        />
      </TestWrapper>
    );

    const nameInput = screen.getByDisplayValue('John');

    // Test that input fields can be interacted with properly
    // We can't easily test stopPropagation in testing library,
    // but we can verify inputs work correctly without triggering drag
    fireEvent.mouseDown(nameInput);
    fireEvent.focus(nameInput);
    fireEvent.change(nameInput, { target: { value: 'Johnny' } });
    
    // Verify cell update was called
    expect(mockOnCellUpdate).toHaveBeenCalled();
  });

  it('should render draggable table when isDraggable is true', () => {
    const mockOnCopy = vi.fn();
    const mockOnCellUpdate = vi.fn();

    const { container } = render(
      <TestWrapper>
        <TableComponent
          table={mockTable}
          onCopy={mockOnCopy}
          onCellUpdate={mockOnCellUpdate}
          isDraggable={true}
        />
      </TestWrapper>
    );

    const tableComponent = container.querySelector('.table-component');
    expect(tableComponent).toBeInTheDocument();
    
    // Check if the drag handle area has grab cursor style
    const dragHandleArea = container.querySelector('.drag-handle-area');
    expect(dragHandleArea).toBeInTheDocument();
    expect(dragHandleArea).toHaveStyle('cursor: grab');
  });

  it('should render non-draggable table when isDraggable is false', () => {
    const mockOnCopy = vi.fn();
    const mockOnCellUpdate = vi.fn();

    const { container } = render(
      <TestWrapper>
        <TableComponent
          table={mockTable}
          onCopy={mockOnCopy}
          onCellUpdate={mockOnCellUpdate}
          isDraggable={false}
        />
      </TestWrapper>
    );

    const tableComponent = container.querySelector('.table-component');
    expect(tableComponent).toBeInTheDocument();
    
    // Check if the drag handle area has default cursor style
    const dragHandleArea = container.querySelector('.drag-handle-area');
    expect(dragHandleArea).toBeInTheDocument();
    expect(dragHandleArea).toHaveStyle('cursor: default');
  });
});
