import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import type { TablesState, CellUpdatePayload, AddTablePayload, CopyTablePayload, ReorderTablesPayload } from '../../types/store.types';
import type { TableData, ColumnConfig, RowData } from '../../types/table.types';

/**
 * Redux slice for managing table state
 * 
 * Handles the following operations:
 * - Creating new tables
 * - Copying existing tables
 * - Updating cell content
 * - Reordering tables
 * - Deleting tables
 */

const initialState: TablesState = {
  items: [],
  nextId: 1,
};

const tablesSlice = createSlice({
  name: 'tables',
  initialState,
  reducers: {
    /**
     * Adds new table to state
     * 
     * Creates table with specified columns and initial rows.
     * Each column and row gets a unique ID.
     * 
     * @param state - current table state
     * @param action - payload with table creation data
     */
    addTable: (state, action: PayloadAction<AddTablePayload>) => {
      const { name, columns, initialRows = 3, initialData = [] } = action.payload;
      
      // Create columns with IDs
      const tableColumns: ColumnConfig[] = columns.map(col => ({
        ...col,
        id: uuidv4(),
      }));

      // Create initial rows with data if provided
      let rows: RowData[];
      if (initialData.length > 0) {
        // Start with provided initial data
        const dataRows = initialData.map((rowData, index) => {
          const rowId = uuidv4();
          const cells: Record<string, string> = {};
          
          // Map form data to column IDs
          tableColumns.forEach((col, colIndex) => {
            const formField = Object.keys(rowData)[colIndex];
            cells[col.id] = rowData[formField] || '';
          });
          
          return {
            id: rowId,
            cells,
          };
        });
        
        // Add additional empty rows to reach minimum of initialRows
        const additionalRows = Array.from({ length: initialRows - initialData.length }, () => ({
          id: uuidv4(),
          cells: tableColumns.reduce((acc, col) => {
            acc[col.id] = '';
            return acc;
          }, {} as Record<string, string>),
        }));
        
        rows = [...dataRows, ...additionalRows];
      } else {
        // Create empty rows
        rows = Array.from({ length: initialRows }, () => ({
          id: uuidv4(),
          cells: tableColumns.reduce((acc, col) => {
            acc[col.id] = '';
            return acc;
          }, {} as Record<string, string>),
        }));
      }

      const newTable: TableData = {
        id: uuidv4(),
        name,
        createdAt: new Date(),
        columns: tableColumns,
        rows,
      };

      state.items.push(newTable);
      state.nextId += 1;
    },

    /**
     * Copies existing table
     * 
     * Creates deep copy of table with all data and structure.
     * Each column and row gets a new unique ID.
     * Copied table is placed after the original.
     * 
     * @param state - current table state
     * @param action - payload with table ID to copy
     */
    copyTable: (state, action: PayloadAction<CopyTablePayload>) => {
      const { tableId } = action.payload;
      const originalTable = state.items.find(table => table.id === tableId);
      
      if (!originalTable) {
        return;
      }

      // Create a deep copy of the table with new IDs
      const copiedColumns: ColumnConfig[] = originalTable.columns.map(col => ({
        ...col,
        id: uuidv4(),
      }));

      const copiedRows: RowData[] = originalTable.rows.map(row => {
        const newRowId = uuidv4();
        const newCells: Record<string, string> = {};
        
        // Map old column IDs to new column IDs and copy cell values
        originalTable.columns.forEach((oldCol, index) => {
          const newColId = copiedColumns[index].id;
          newCells[newColId] = row.cells[oldCol.id] || '';
        });

        return {
          id: newRowId,
          cells: newCells,
        };
      });

      const copiedTable: TableData = {
        id: uuidv4(),
        name: `${originalTable.name} (Copy)`,
        createdAt: new Date(),
        columns: copiedColumns,
        rows: copiedRows,
      };

      // Insert the copied table after the original table
      const originalIndex = state.items.findIndex(table => table.id === tableId);
      state.items.splice(originalIndex + 1, 0, copiedTable);
      state.nextId += 1;
    },

    /**
     * Updates cell content in table
     * 
     * Finds specified table, row and column,
     * then updates cell value.
     * 
     * @param state - current table state
     * @param action - payload with cell update data
     */
    updateCell: (state, action: PayloadAction<CellUpdatePayload>) => {
      const { tableId, rowId, columnId, value } = action.payload;
      
      const table = state.items.find(t => t.id === tableId);
      if (!table) {
        return;
      }

      const row = table.rows.find(r => r.id === rowId);
      if (!row) {
        return;
      }

      // Update the cell value
      row.cells[columnId] = value;
    },

    /**
     * Reorders tables in list
     * 
     * Used for drag & drop functionality.
     * Moves table from one position to another,
     * updating order in items array.
     * 
     * @param state - current table state
     * @param action - payload with dragged and target table IDs
     */
    reorderTables: (state, action: PayloadAction<ReorderTablesPayload>) => {
      const { activeId, overId } = action.payload;
      
      const activeIndex = state.items.findIndex(table => table.id === activeId);
      const overIndex = state.items.findIndex(table => table.id === overId);
      
      if (activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
        // Remove the active item and insert it at the new position
        const [movedTable] = state.items.splice(activeIndex, 1);
        state.items.splice(overIndex, 0, movedTable);
      }
    },
  },
});

export const { addTable, copyTable, updateCell, reorderTables } = tablesSlice.actions;
export default tablesSlice.reducer;