import { describe, it, expect, beforeEach } from 'vitest';
import tablesReducer, { addTable, copyTable, updateCell } from '../tablesSlice';
import type { TablesState } from '../../../types/store.types';
import type { TableData } from '../../../types/table.types';

describe('tablesSlice', () => {
  let initialState: TablesState;

  beforeEach(() => {
    initialState = {
      items: [],
      nextId: 1,
    };
  });

  describe('addTable', () => {
    it('should add a new table with correct structure', () => {
      const tableConfig = {
        name: 'Test Table',
        columns: [
          { name: 'Name', type: 'text' as const },
          { name: 'Age', type: 'number' as const },
        ],
        initialRows: 2,
      };

      const action = addTable(tableConfig);
      const newState = tablesReducer(initialState, action);

      expect(newState.items).toHaveLength(1);
      expect(newState.nextId).toBe(2);

      const table = newState.items[0];
      expect(table.name).toBe('Test Table');
      expect(table.columns).toHaveLength(2);
      expect(table.rows).toHaveLength(2);
      expect(table.id).toBeDefined();
      expect(table.createdAt).toBeInstanceOf(Date);

      // Check columns have IDs
      table.columns.forEach(col => {
        expect(col.id).toBeDefined();
      });

      // Check rows have correct structure
      table.rows.forEach(row => {
        expect(row.id).toBeDefined();
        expect(Object.keys(row.cells)).toHaveLength(2);
        table.columns.forEach(col => {
          expect(row.cells[col.id]).toBe('');
        });
      });
    });

    it('should use default initialRows when not provided', () => {
      const tableConfig = {
        name: 'Test Table',
        columns: [{ name: 'Name', type: 'text' as const }],
      };

      const action = addTable(tableConfig);
      const newState = tablesReducer(initialState, action);

      expect(newState.items[0].rows).toHaveLength(3); // default is 3
    });
  });

  describe('copyTable', () => {
    let stateWithTable: TablesState;
    let originalTable: TableData;

    beforeEach(() => {
      // Create a state with one table
      const tableConfig = {
        name: 'Original Table',
        columns: [
          { name: 'Name', type: 'text' as const },
          { name: 'Age', type: 'number' as const },
        ],
        initialRows: 2,
      };

      const addAction = addTable(tableConfig);
      stateWithTable = tablesReducer(initialState, addAction);
      originalTable = stateWithTable.items[0];

      // Add some data to the original table
      const updateAction = updateCell({
        tableId: originalTable.id,
        rowId: originalTable.rows[0].id,
        columnId: originalTable.columns[0].id,
        value: 'John Doe',
      });
      stateWithTable = tablesReducer(stateWithTable, updateAction);
    });

    it('should copy a table with new IDs but same data', () => {
      const copyAction = copyTable({ tableId: originalTable.id });
      const newState = tablesReducer(stateWithTable, copyAction);

      expect(newState.items).toHaveLength(2);
      expect(newState.nextId).toBe(3);

      const copiedTable = newState.items[1];
      expect(copiedTable.id).not.toBe(originalTable.id);
      expect(copiedTable.name).toBe('Original Table (Copy)');
      expect(copiedTable.columns).toHaveLength(originalTable.columns.length);
      expect(copiedTable.rows).toHaveLength(originalTable.rows.length);

      // Check that column IDs are different but names are the same
      copiedTable.columns.forEach((col, index) => {
        expect(col.id).not.toBe(originalTable.columns[index].id);
        expect(col.name).toBe(originalTable.columns[index].name);
        expect(col.type).toBe(originalTable.columns[index].type);
      });

      // Check that row IDs are different but data is copied
      copiedTable.rows.forEach((row, index) => {
        expect(row.id).not.toBe(originalTable.rows[index].id);
        
        // Check that cell data is copied correctly with new column IDs
        const copiedFirstCellValue = row.cells[copiedTable.columns[0].id];
        
        if (index === 0) {
          expect(copiedFirstCellValue).toBe('John Doe'); // Data should be copied
        }
      });
    });

    it('should not copy if table ID does not exist', () => {
      const copyAction = copyTable({ tableId: 'non-existent-id' });
      const newState = tablesReducer(stateWithTable, copyAction);

      expect(newState.items).toHaveLength(1); // No change
      expect(newState.nextId).toBe(2); // No change
    });

    it('should insert copied table after original table', () => {
      // Add another table first
      const anotherTableConfig = {
        name: 'Another Table',
        columns: [{ name: 'Test', type: 'text' as const }],
      };
      const addAction = addTable(anotherTableConfig);
      let stateWithTwoTables = tablesReducer(stateWithTable, addAction);

      // Copy the first table
      const copyAction = copyTable({ tableId: originalTable.id });
      const newState = tablesReducer(stateWithTwoTables, copyAction);

      expect(newState.items).toHaveLength(3);
      expect(newState.items[0].name).toBe('Original Table');
      expect(newState.items[1].name).toBe('Original Table (Copy)');
      expect(newState.items[2].name).toBe('Another Table');
    });
  });

  describe('updateCell', () => {
    let stateWithTable: TablesState;
    let table: TableData;

    beforeEach(() => {
      const tableConfig = {
        name: 'Test Table',
        columns: [{ name: 'Name', type: 'text' as const }],
        initialRows: 1,
      };

      const addAction = addTable(tableConfig);
      stateWithTable = tablesReducer(initialState, addAction);
      table = stateWithTable.items[0];
    });

    it('should update cell value correctly', () => {
      const updateAction = updateCell({
        tableId: table.id,
        rowId: table.rows[0].id,
        columnId: table.columns[0].id,
        value: 'Updated Value',
      });

      const newState = tablesReducer(stateWithTable, updateAction);
      const updatedTable = newState.items[0];
      const cellValue = updatedTable.rows[0].cells[table.columns[0].id];

      expect(cellValue).toBe('Updated Value');
    });

    it('should not update if table does not exist', () => {
      const updateAction = updateCell({
        tableId: 'non-existent-table',
        rowId: table.rows[0].id,
        columnId: table.columns[0].id,
        value: 'Updated Value',
      });

      const newState = tablesReducer(stateWithTable, updateAction);
      expect(newState).toEqual(stateWithTable); // No change
    });

    it('should not update if row does not exist', () => {
      const updateAction = updateCell({
        tableId: table.id,
        rowId: 'non-existent-row',
        columnId: table.columns[0].id,
        value: 'Updated Value',
      });

      const newState = tablesReducer(stateWithTable, updateAction);
      expect(newState).toEqual(stateWithTable); // No change
    });

    it('should update cell even if column does not exist (creates new cell)', () => {
      const updateAction = updateCell({
        tableId: table.id,
        rowId: table.rows[0].id,
        columnId: 'non-existent-column',
        value: 'New Cell Value',
      });

      const newState = tablesReducer(stateWithTable, updateAction);
      const updatedTable = newState.items[0];
      const cellValue = updatedTable.rows[0].cells['non-existent-column'];

      expect(cellValue).toBe('New Cell Value');
    });
  });
});