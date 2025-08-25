import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TableBody from '../TableBody';
import type { ColumnConfig, RowData } from '../../../types/table.types';

const mockColumns: ColumnConfig[] = [
  { id: 'col-1', name: 'Name', type: 'text' },
  { id: 'col-2', name: 'Age', type: 'number' },
  { id: 'col-3', name: 'Status', type: 'select', options: ['Active', 'Inactive'] }
];

const mockRows: RowData[] = [
  { id: 'row-1', cells: { 'col-1': 'John', 'col-2': '25', 'col-3': 'Active' } },
  { id: 'row-2', cells: { 'col-1': 'Jane', 'col-2': '30', 'col-3': 'Inactive' } }
];

describe('TableBody', () => {
  it('renders all rows and cells', () => {
    render(
      <table>
        <TableBody columns={mockColumns} rows={mockRows} />
      </table>
    );
    
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(screen.getByText('Inactive')).toBeInTheDocument();
  });

  it('renders input fields when onCellUpdate is provided', () => {
    const mockOnCellUpdate = vi.fn();
    render(
      <table>
        <TableBody columns={mockColumns} rows={mockRows} onCellUpdate={mockOnCellUpdate} />
      </table>
    );
    
    expect(screen.getByDisplayValue('John')).toBeInTheDocument();
    expect(screen.getByDisplayValue('25')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Active')).toBeInTheDocument();
  });

  it('renders text spans when onCellUpdate is not provided', () => {
    render(
      <table>
        <TableBody columns={mockColumns} rows={mockRows} />
      </table>
    );
    
    expect(screen.queryByDisplayValue('John')).not.toBeInTheDocument();
    expect(screen.getByText('John')).toBeInTheDocument();
  });

  it('calls onCellUpdate when input value changes', () => {
    const mockOnCellUpdate = vi.fn();
    render(
      <table>
        <TableBody columns={mockColumns} rows={mockRows} onCellUpdate={mockOnCellUpdate} />
      </table>
    );
    
    const nameInput = screen.getByDisplayValue('John');
    fireEvent.change(nameInput, { target: { value: 'Johnny' } });
    
    expect(mockOnCellUpdate).toHaveBeenCalledWith('row-1', 'col-1', 'Johnny');
  });

  it('renders number input for number type columns', () => {
    const mockOnCellUpdate = vi.fn();
    render(
      <table>
        <TableBody columns={mockColumns} rows={mockRows} onCellUpdate={mockOnCellUpdate} />
      </table>
    );
    
    const ageInput = screen.getByDisplayValue('25');
    expect(ageInput).toHaveAttribute('type', 'number');
  });

  it('renders text input for text and select type columns', () => {
    const mockOnCellUpdate = vi.fn();
    render(
      <table>
        <TableBody columns={mockColumns} rows={mockRows} onCellUpdate={mockOnCellUpdate} />
      </table>
    );
    
    const nameInput = screen.getByDisplayValue('John');
    const statusInput = screen.getByDisplayValue('Active');
    
    expect(nameInput).toHaveAttribute('type', 'text');
    expect(statusInput).toHaveAttribute('type', 'text');
  });

  it('displays empty state when no rows are provided', () => {
    render(
      <table>
        <TableBody columns={mockColumns} rows={[]} />
      </table>
    );
    
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('handles missing cell values gracefully', () => {
    const incompleteRows: RowData[] = [
      { id: 'row-1', cells: { 'col-1': 'John' } } // Missing col-2 and col-3
    ];
    
    render(
      <table>
        <TableBody columns={mockColumns} rows={incompleteRows} />
      </table>
    );
    
    expect(screen.getByText('John')).toBeInTheDocument();
    // Should not crash when missing cell values
  });

  it('renders correct number of rows', () => {
    render(
      <table>
        <TableBody columns={mockColumns} rows={mockRows} />
      </table>
    );
    
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(2);
  });

  it('renders correct number of cells per row', () => {
    render(
      <table>
        <TableBody columns={mockColumns} rows={mockRows} />
      </table>
    );
    
    const cells = screen.getAllByRole('cell');
    expect(cells).toHaveLength(6); // 2 rows × 3 columns
  });
});
