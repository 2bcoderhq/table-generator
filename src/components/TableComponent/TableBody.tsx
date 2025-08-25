import React from 'react';
import type { ColumnConfig, RowData } from '../../types/table.types';

interface TableBodyProps {
  columns: ColumnConfig[];
  rows: RowData[];
  onCellUpdate?: (rowId: string, columnId: string, value: string) => void;
}

const TableBody: React.FC<TableBodyProps> = ({ columns, rows, onCellUpdate }) => {
  const handleCellChange = (rowId: string, columnId: string, value: string) => {
    if (onCellUpdate) {
      onCellUpdate(rowId, columnId, value);
    }
  };

  if (rows.length === 0) {
    return (
      <tbody>
        <tr>
          <td colSpan={columns.length} className="table-component__empty">
            No data available
          </td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody>
      {rows.map((row) => (
        <tr key={row.id} className="table-body__row">
          {columns.map((column) => (
            <td key={`${row.id}-${column.id}`} className="table-body__cell">
              {onCellUpdate ? (
                <input
                  type={column.type === 'number' ? 'number' : 'text'}
                  value={row.cells[column.id] || ''}
                  onChange={(e) => handleCellChange(row.id, column.id, e.target.value)}
                  onMouseDown={(e) => e.stopPropagation()}
                  onFocus={(e) => e.stopPropagation()}
                  className="cell-input"
                />
              ) : (
                <span>{row.cells[column.id] || ''}</span>
              )}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};

export default TableBody;
