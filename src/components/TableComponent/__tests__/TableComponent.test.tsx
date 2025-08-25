import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TableComponent from '../TableComponent';
import type { TableData } from '../../../types/table.types';

const mockTable: TableData = {
  id: 'table-1',
  name: 'Test Table',
  createdAt: new Date(),
  columns: [
    { id: 'col-1', name: 'Name', type: 'text' },
    { id: 'col-2', name: 'Age', type: 'number', required: true },
    { id: 'col-3', name: 'Status', type: 'select', options: ['Active', 'Inactive'] }
  ],
  rows: [
    { id: 'row-1', cells: { 'col-1': 'John', 'col-2': '25', 'col-3': 'Active' } },
    { id: 'row-2', cells: { 'col-1': 'Jane', 'col-2': '30', 'col-3': 'Inactive' } }
  ]
};

describe('TableComponent', () => {
  it('renders table component', () => {
    render(<TableComponent table={mockTable} />);
    
    // Table should render with column headers and data
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('renders column headers in table', () => {
    render(<TableComponent table={mockTable} />);
    
    // Headers should be present in the table
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Age')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  it('does not display column types in headers', () => {
    render(<TableComponent table={mockTable} />);
    
    expect(screen.queryByText('(text)')).not.toBeInTheDocument();
    expect(screen.queryByText('(number)')).not.toBeInTheDocument();
    expect(screen.queryByText('(select)')).not.toBeInTheDocument();
  });

  it('shows required indicator for required columns', () => {
    render(<TableComponent table={mockTable} />);
    
    const requiredIndicator = screen.getByText('*');
    expect(requiredIndicator).toBeInTheDocument();
  });

  it('does not render table title', () => {
    render(<TableComponent table={mockTable} />);
    
    // Table title should not be present
    expect(screen.queryByText('Test Table')).not.toBeInTheDocument();
  });

  it('renders all row data correctly when onCellUpdate is provided', () => {
    const mockOnCellUpdate = vi.fn();
    render(<TableComponent table={mockTable} onCellUpdate={mockOnCellUpdate} />);
    
    expect(screen.getByDisplayValue('John')).toBeInTheDocument();
    expect(screen.getByDisplayValue('25')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Active')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Jane')).toBeInTheDocument();
    expect(screen.getByDisplayValue('30')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Inactive')).toBeInTheDocument();
  });

  it('renders all row data as text when onCellUpdate is not provided', () => {
    render(<TableComponent table={mockTable} />);
    
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(screen.getByText('Inactive')).toBeInTheDocument();
  });

  it('renders Copy button when onCopy prop is provided', () => {
    const mockOnCopy = vi.fn();
    render(<TableComponent table={mockTable} onCopy={mockOnCopy} />);
    
    const copyButton = screen.getByText('Copy');
    expect(copyButton).toBeInTheDocument();
  });

  it('does not render Copy button when onCopy prop is not provided', () => {
    render(<TableComponent table={mockTable} />);
    
    const copyButton = screen.queryByText('Copy');
    expect(copyButton).not.toBeInTheDocument();
  });

  it('calls onCopy with correct table ID when Copy button is clicked', () => {
    const mockOnCopy = vi.fn();
    render(<TableComponent table={mockTable} onCopy={mockOnCopy} />);
    
    const copyButton = screen.getByText('Copy');
    fireEvent.click(copyButton);
    
    expect(mockOnCopy).toHaveBeenCalledWith('table-1');
  });

  it('calls onCellUpdate when cell value is changed', () => {
    const mockOnCellUpdate = vi.fn();
    render(<TableComponent table={mockTable} onCellUpdate={mockOnCellUpdate} />);
    
    const nameInput = screen.getByDisplayValue('John');
    fireEvent.change(nameInput, { target: { value: 'Johnny' } });
    
    expect(mockOnCellUpdate).toHaveBeenCalledWith('table-1', 'row-1', 'col-1', 'Johnny');
  });

  it('renders number input for number type columns', () => {
    render(<TableComponent table={mockTable} onCellUpdate={vi.fn()} />);
    
    const ageInput = screen.getByDisplayValue('25');
    expect(ageInput).toHaveAttribute('type', 'number');
  });

  it('renders text input for text type columns', () => {
    render(<TableComponent table={mockTable} onCellUpdate={vi.fn()} />);
    
    const nameInput = screen.getByDisplayValue('John');
    expect(nameInput).toHaveAttribute('type', 'text');
  });

  it('displays empty state when no rows are provided', () => {
    const emptyTable = { ...mockTable, rows: [] };
    render(<TableComponent table={emptyTable} />);
    
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('applies grid position styles when provided', () => {
    const gridPosition = { width: '50%', row: 1, column: 2 };
    render(<TableComponent table={mockTable} gridPosition={gridPosition} />);
    
    const tableComponent = screen.getByRole('table').closest('.table-component');
    expect(tableComponent).toHaveStyle({ width: '50%' });
  });

  it('renders cell values as text when onCellUpdate is not provided', () => {
    render(<TableComponent table={mockTable} />);
    
    // When onCellUpdate is not provided, cells should render as spans, not inputs
    expect(screen.queryByDisplayValue('John')).not.toBeInTheDocument();
    expect(screen.getByText('John')).toBeInTheDocument();
  });
});
