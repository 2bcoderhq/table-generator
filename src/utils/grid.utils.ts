import type { GridPosition } from '../types';

/**
 * Calculate grid position for a table based on its index
 * Logic: 1 table = 100%, 2 tables = 50% each, 3 tables = 33.33% each
 * 4+ tables start new row
 */
export const calculateGridPosition = (
  tableIndex: number,
  totalTables: number
): GridPosition => {
  // Calculate which row this table should be in
  const row = Math.floor(tableIndex / 3);
  
  // Calculate position within the row (0, 1, or 2)
  const column = tableIndex % 3;
  
  // Calculate how many tables are in this specific row
  const startOfRow = row * 3;
  const endOfRow = Math.min(startOfRow + 3, totalTables);
  const tablesInThisRow = endOfRow - startOfRow;
  
  // Determine width based on number of tables in this row
  // Adjust widths to account for gap (1rem) between elements
  let width: string;
  if (tablesInThisRow === 1) {
    width = '100%';
  } else if (tablesInThisRow === 2) {
    width = 'calc(50% - 0.5rem)'; // 50% minus half the gap
  } else {
    width = 'calc(33.333% - 0.667rem)'; // 33.33% minus 2/3 of the gap
  }
  
  return {
    width,
    row,
    column,
  };
};
