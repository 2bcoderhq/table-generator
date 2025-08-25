import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { TableData, GridPosition } from '../../types/table.types';
import TableHeader from './TableHeader';
import TableBody from './TableBody';
import './TableComponent.css';

interface TableComponentProps {
  table: TableData;
  onCopy?: (tableId: string) => void;
  onCellUpdate?: (tableId: string, rowId: string, columnId: string, value: string) => void;
  gridPosition?: GridPosition;
  isDraggable?: boolean;
}

const TableComponent: React.FC<TableComponentProps> = ({
  table,
  onCopy,
  onCellUpdate,
  gridPosition,
  isDraggable = false,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: table.id,
    disabled: !isDraggable,
  });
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

  const style: React.CSSProperties = {
    ...(gridPosition ? { width: gridPosition.width } : {}),
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div 
      ref={setNodeRef}
      className={`table-component ${isDragging ? 'table-component--dragging' : ''}`}
      style={style}
    >
      <table className="table-component__table">
        <TableHeader 
          columns={table.columns} 
          onCopy={onCopy} 
          onCopyClick={handleCopy}
          isDraggable={isDraggable}
          dragAttributes={attributes}
          dragListeners={listeners}
        />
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
