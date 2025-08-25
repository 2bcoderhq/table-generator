import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import type { TableData } from '../../types/table.types';
import { calculateGridPosition } from '../../utils/grid.utils';
import TableComponent from '../TableComponent';
import './TablesGrid.css';

interface TablesGridProps {
  tables: TableData[];
  onCopy: (tableId: string) => void;
  onCellUpdate: (tableId: string, rowId: string, columnId: string, value: string) => void;
  onReorder: (activeId: string, overId: string) => void;
}

const TablesGrid: React.FC<TablesGridProps> = ({
  tables,
  onCopy,
  onCellUpdate,
  onReorder,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      onReorder(String(active.id), String(over.id));
    }
  };
  if (tables.length === 0) {
    return (
      <div className="empty-state">
        <p>No tables created yet. Click "Create table" to get started!</p>
      </div>
    );
  }

  const tableIds = tables.map(table => table.id);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={tableIds} strategy={rectSortingStrategy}>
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
                isDraggable={true}
              />
            );
          })}
        </div>
      </SortableContext>
    </DndContext>
  );
};

export default TablesGrid;
