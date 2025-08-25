import { describe, it, expect } from 'vitest';
import tablesReducer, { addTable, reorderTables } from '../tablesSlice';
import type { TablesState } from '../../../types/store.types';

describe('tablesSlice - Drag and Drop', () => {
  const initialState: TablesState = {
    items: [],
    nextId: 1,
  };

  it('should reorder tables correctly when moving from first to last position', () => {
    // Setup: Create three tables
    let state = initialState;
    
    state = tablesReducer(state, addTable({
      name: 'Table A',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));
    
    state = tablesReducer(state, addTable({
      name: 'Table B',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));
    
    state = tablesReducer(state, addTable({
      name: 'Table C',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));

    const originalOrder = state.items.map(table => table.name);
    expect(originalOrder).toEqual(['Table A', 'Table B', 'Table C']);

    // Move Table A (first) to last position (after Table C)
    const tableAId = state.items[0].id;
    const tableCId = state.items[2].id;

    state = tablesReducer(state, reorderTables({
      activeId: tableAId,
      overId: tableCId,
    }));

    const newOrder = state.items.map(table => table.name);
    expect(newOrder).toEqual(['Table B', 'Table C', 'Table A']);
  });

  it('should reorder tables correctly when moving from last to first position', () => {
    // Setup: Create three tables
    let state = initialState;
    
    state = tablesReducer(state, addTable({
      name: 'Table A',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));
    
    state = tablesReducer(state, addTable({
      name: 'Table B',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));
    
    state = tablesReducer(state, addTable({
      name: 'Table C',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));

    // Move Table C (last) to first position (before Table A)
    const tableAId = state.items[0].id;
    const tableCId = state.items[2].id;

    state = tablesReducer(state, reorderTables({
      activeId: tableCId,
      overId: tableAId,
    }));

    const newOrder = state.items.map(table => table.name);
    expect(newOrder).toEqual(['Table C', 'Table A', 'Table B']);
  });

  it('should not change order when dropping on the same table', () => {
    // Setup: Create two tables
    let state = initialState;
    
    state = tablesReducer(state, addTable({
      name: 'Table A',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));
    
    state = tablesReducer(state, addTable({
      name: 'Table B',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));

    const originalOrder = state.items.map(table => table.name);
    const tableAId = state.items[0].id;

    // Try to drop Table A on itself
    state = tablesReducer(state, reorderTables({
      activeId: tableAId,
      overId: tableAId,
    }));

    const newOrder = state.items.map(table => table.name);
    expect(newOrder).toEqual(originalOrder);
  });

  it('should handle invalid table IDs gracefully', () => {
    // Setup: Create one table
    let state = initialState;
    
    state = tablesReducer(state, addTable({
      name: 'Table A',
      columns: [{ name: 'Column 1', type: 'text', required: false }],
      initialRows: 1,
    }));

    const originalOrder = state.items.map(table => table.name);

    // Try to reorder with invalid IDs
    state = tablesReducer(state, reorderTables({
      activeId: 'invalid-id',
      overId: 'another-invalid-id',
    }));

    const newOrder = state.items.map(table => table.name);
    expect(newOrder).toEqual(originalOrder);
  });

  it('should preserve table data when reordering', () => {
    // Setup: Create tables with different data
    let state = initialState;
    
    state = tablesReducer(state, addTable({
      name: 'Table A',
      columns: [
        { name: 'Name', type: 'text', required: true },
        { name: 'Age', type: 'number', required: false }
      ],
      initialRows: 2,
    }));
    
    state = tablesReducer(state, addTable({
      name: 'Table B',
      columns: [{ name: 'Email', type: 'text', required: true }],
      initialRows: 1,
    }));

    const tableAId = state.items[0].id;
    const tableBId = state.items[1].id;
    
    // Store original data
    const originalTableA = { ...state.items[0] };
    const originalTableB = { ...state.items[1] };

    // Reorder tables
    state = tablesReducer(state, reorderTables({
      activeId: tableAId,
      overId: tableBId,
    }));

    // Check that data is preserved but order changed
    expect(state.items).toHaveLength(2);
    expect(state.items[0].id).toBe(originalTableB.id);
    expect(state.items[0].name).toBe(originalTableB.name);
    expect(state.items[1].id).toBe(originalTableA.id);
    expect(state.items[1].name).toBe(originalTableA.name);
    expect(state.items[1].columns).toHaveLength(2);
  });
});
