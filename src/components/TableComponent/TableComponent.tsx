import React from 'react';
import type { TableData, GridPosition } from '../../types/table.types';
import TableHeader from './TableHeader';
import TableBody from './TableBody';
import './TableComponent.css';

interface TableComponentProps {
  table: TableData;
  onCopy?: (tableId: string) => void;
  onCellUpdate?: (tableId: string, rowId: string, columnId: string, value: string) => void;
  gridPosition?: GridPosition;
}

const TableComponent: React.FC<TableComponentProps> = ({
  table,
  onCopy,
  onCellUpdate,
  gridPosition
}) => {
  const handleCopy = () => {
    if (onCopy) {
      onCopy(table.id);
    }
  };

  const handleCellUpdate = (rowId: string, columnId: string, value: string) => {
    if (onCellUpdate) {
      onCellUpdate(table.id, rowId, columnId, value);
    }
  };

  const tableStyle: React.CSSProperties = gridPosition ? {
    width: gridPosition.width
  } : {};

  return (
    <div className="table-component" style={tableStyle}>
      <table className="table-component__table">
        <TableHeader columns={table.columns} onCopy={onCopy} onCopyClick={handleCopy} />
        <TableBody 
          columns={table.columns}
          rows={table.rows}
          onCellUpdate={onCellUpdate ? handleCellUpdate : undefined}
        />
      </table>
    </div>
  );
};

export default TableComponent;
