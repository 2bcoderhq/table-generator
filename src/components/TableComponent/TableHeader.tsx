import React from 'react';
import type { ColumnConfig } from '../../types/table.types';
import type { DraggableAttributes } from '@dnd-kit/core';
import type { SyntheticListeners } from '@dnd-kit/core';

interface TableHeaderProps {
  columns: ColumnConfig[];
  onCopy?: (tableId: string) => void;
  onCopyClick?: () => void;
  isDraggable?: boolean;
  dragAttributes?: DraggableAttributes;
  dragListeners?: SyntheticListeners;
}

const TableHeader: React.FC<TableHeaderProps> = ({ 
  columns, 
  onCopy, 
  onCopyClick, 
  isDraggable = false,
  dragAttributes,
  dragListeners 
}) => {
  return (
    <thead className="table-header">
      <tr>
        {columns.map((column, index) => (
          <th key={column.id} className="table-header__cell">
            <div className="header-content">
              <div 
                className={`drag-handle-area ${isDraggable ? 'draggable-area' : ''}`}
                style={{ cursor: isDraggable ? 'grab' : 'default', flex: 1 }}
                {...(isDraggable ? { ...dragAttributes, ...dragListeners } : {})}
              >
                <span className="column-name">
                  {column.name}
                  {column.required && <span className="required-indicator"> *</span>}
                </span>
              </div>
              {index === columns.length - 1 && onCopy && (
                <button
                  className="table-header__copy-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onCopyClick) {
                      onCopyClick();
                    }
                  }}
                  onMouseDown={(e) => {
                    e.stopPropagation();
                  }}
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
