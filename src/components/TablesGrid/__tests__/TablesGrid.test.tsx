import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TablesGrid from '../TablesGrid';
import type { TableData } from '../../../types/table.types';

// Mock the grid utils
vi.mock('../../../utils/grid.utils', () => ({
  calculateGridPosition: vi.fn((index: number) => ({
    width: index === 0 ? '100%' : 'calc(50% - 0.5rem)',
    row: 0,
    column: index,
  })),
}));

// Mock TableComponent
vi.mock('../../TableComponent', () => ({
  default: ({ table, gridPosition }: any) => (
    <div 
      data-testid={`table-${table.id}`}
      data-width={gridPosition?.width}
      data-row={gridPosition?.row}
      data-column={gridPosition?.column}
    >
      {table.name}
    </div>
  ),
}));

const mockTable1: TableData = {
  id: '1',
  name: 'Test Table 1',
  createdAt: new Date(),
  columns: [
    { id: '1', name: 'Name', type: 'text' },
    { id: '2', name: 'Age', type: 'number' },
  ],
  rows: [
    { id: '1', cells: { '1': 'John', '2': '25' } },
  ],
};

const mockTable2: TableData = {
  id: '2',
  name: 'Test Table 2',
  createdAt: new Date(),
  columns: [
    { id: '1', name: 'Product', type: 'text' },
    { id: '2', name: 'Price', type: 'number' },
  ],
  rows: [
    { id: '1', cells: { '1': 'Laptop', '2': '999' } },
  ],
};

describe('TablesGrid', () => {
  const mockOnCopy = vi.fn();
  const mockOnCellUpdate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders empty state when no tables are provided', () => {
    render(
      <TablesGrid
        tables={[]}
        onCopy={mockOnCopy}
        onCellUpdate={mockOnCellUpdate}
      />
    );

    expect(screen.getByText('No tables created yet. Click "Create table" to get started!')).toBeInTheDocument();
  });

  it('renders single table with correct grid position', () => {
    render(
      <TablesGrid
        tables={[mockTable1]}
        onCopy={mockOnCopy}
        onCellUpdate={mockOnCellUpdate}
      />
    );

    const table = screen.getByTestId('table-1');
    expect(table).toBeInTheDocument();
    expect(table).toHaveAttribute('data-width', '100%');
    expect(table).toHaveAttribute('data-row', '0');
    expect(table).toHaveAttribute('data-column', '0');
  });

  it('renders multiple tables with correct grid positions', () => {
    render(
      <TablesGrid
        tables={[mockTable1, mockTable2]}
        onCopy={mockOnCopy}
        onCellUpdate={mockOnCellUpdate}
      />
    );

    const table1 = screen.getByTestId('table-1');
    const table2 = screen.getByTestId('table-2');

    expect(table1).toBeInTheDocument();
    expect(table2).toBeInTheDocument();
    
    expect(table1).toHaveAttribute('data-width', '100%');
    expect(table2).toHaveAttribute('data-width', 'calc(50% - 0.5rem)');
  });

  it('passes correct props to TableComponent', () => {
    render(
      <TablesGrid
        tables={[mockTable1]}
        onCopy={mockOnCopy}
        onCellUpdate={mockOnCellUpdate}
      />
    );

    const table = screen.getByTestId('table-1');
    expect(table).toHaveTextContent('Test Table 1');
  });

  it('renders tables with different grid positions correctly', () => {
    render(
      <TablesGrid
        tables={[mockTable1, mockTable2]}
        onCopy={mockOnCopy}
        onCellUpdate={mockOnCellUpdate}
      />
    );

    // Should render both tables
    expect(screen.getByTestId('table-1')).toBeInTheDocument();
    expect(screen.getByTestId('table-2')).toBeInTheDocument();
    
    // Both should have different widths according to our mock
    const table1 = screen.getByTestId('table-1');
    const table2 = screen.getByTestId('table-2');
    
    expect(table1).toHaveAttribute('data-width', '100%');
    expect(table2).toHaveAttribute('data-width', 'calc(50% - 0.5rem)');
  });

  it('applies correct CSS classes', () => {
    render(
      <TablesGrid
        tables={[mockTable1]}
        onCopy={mockOnCopy}
        onCellUpdate={mockOnCellUpdate}
      />
    );

    const grid = screen.getByTestId('table-1').parentElement;
    expect(grid).toHaveClass('tables-grid');
  });
});
