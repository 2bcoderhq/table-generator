import React from 'react';
import type { ColumnConfig } from '../../types/table.types';

interface TableHeaderProps {
  columns: ColumnConfig[];
  onCopy?: (tableId: string) => void;
  onCopyClick?: () => void;
}

const TableHeader: React.FC<TableHeaderProps> = ({ columns, onCopy, onCopyClick }) => {
  return (
    <thead className="table-header">
      <tr>
        {columns.map((column, index) => (
          <th key={column.id} className="table-header__cell">
            <div className="header-content">
              <span className="column-name">
                {column.name}
                {column.required && <span className="required-indicator"> *</span>}
              </span>
              {index === columns.length - 1 && onCopy && (
                <button
                  className="table-header__copy-btn"
                  onClick={onCopyClick}
                  type="button"
                >
                  Copy
                </button>
              )}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
