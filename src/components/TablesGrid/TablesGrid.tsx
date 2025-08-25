import React from 'react';
import type { TableData } from '../../types/table.types';
import { calculateGridPosition } from '../../utils/grid.utils';
import TableComponent from '../TableComponent';
import './TablesGrid.css';

interface TablesGridProps {
  tables: TableData[];
  onCopy: (tableId: string) => void;
  onCellUpdate: (tableId: string, rowId: string, columnId: string, value: string) => void;
}

const TablesGrid: React.FC<TablesGridProps> = ({
  tables,
  onCopy,
  onCellUpdate,
}) => {
  if (tables.length === 0) {
    return (
      <div className="empty-state">
        <p>No tables created yet. Click "Create table" to get started!</p>
      </div>
    );
  }

  return (
    <div className="tables-grid">
      {tables.map((table, index) => {
        const gridPosition = calculateGridPosition(index, tables.length);
        
        return (
          <TableComponent
            key={table.id}
            table={table}
            onCopy={onCopy}
            onCellUpdate={onCellUpdate}
            gridPosition={gridPosition}
          />
        );
      })}
    </div>
  );
};

export default TablesGrid;
