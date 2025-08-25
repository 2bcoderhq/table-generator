import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TableHeader from '../TableHeader';
import type { ColumnConfig } from '../../../types/table.types';

const mockColumns: ColumnConfig[] = [
  { id: 'col-1', name: 'Name', type: 'text' },
  { id: 'col-2', name: 'Age', type: 'number', required: true },
  { id: 'col-3', name: 'Status', type: 'select', options: ['Active', 'Inactive'] }
];

describe('TableHeader', () => {
  it('renders all column names', () => {
    render(
      <table>
        <TableHeader columns={mockColumns} />
      </table>
    );
    
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Age')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  it('displays column types', () => {
    render(
      <table>
        <TableHeader columns={mockColumns} />
      </table>
    );
    
    expect(screen.getByText('(text)')).toBeInTheDocument();
    expect(screen.getByText('(number)')).toBeInTheDocument();
    expect(screen.getByText('(select)')).toBeInTheDocument();
  });

  it('shows required indicator for required columns', () => {
    render(
      <table>
        <TableHeader columns={mockColumns} />
      </table>
    );
    
    const requiredIndicator = screen.getByText('*');
    expect(requiredIndicator).toBeInTheDocument();
  });

  it('does not show required indicator for non-required columns', () => {
    const nonRequiredColumns = mockColumns.filter(col => !col.required);
    render(
      <table>
        <TableHeader columns={nonRequiredColumns} />
      </table>
    );
    
    const requiredIndicator = screen.queryByText('*');
    expect(requiredIndicator).not.toBeInTheDocument();
  });

  it('renders correct number of header cells', () => {
    render(
      <table>
        <TableHeader columns={mockColumns} />
      </table>
    );
    
    const headerCells = screen.getAllByRole('columnheader');
    expect(headerCells).toHaveLength(3);
  });

  it('handles empty columns array', () => {
    render(
      <table>
        <TableHeader columns={[]} />
      </table>
    );
    
    const headerCells = screen.queryAllByRole('columnheader');
    expect(headerCells).toHaveLength(0);
  });
});
