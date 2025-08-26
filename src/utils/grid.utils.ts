import type { GridPosition } from '../types';

/**
 * Calculates table position in CSS Grid based on its index
 * 
 * Placement logic:
 * - 1 table: takes 100% width
 * - 2 tables: each takes 50% width
 * - 3 tables: each takes 33.33% width
 * - 4+ tables: automatically wrap to new row
 * 
 * @param tableIndex - table index in array (starting from 0)
 * @param totalTables - total number of tables
 * @returns object with grid position information
 */
export const calculateGridPosition = (
  tableIndex: number,
  totalTables: number
): GridPosition => {
  // Calculate row number for table (each row contains maximum 3 tables)
  const row = Math.floor(tableIndex / 3);
  
  // Calculate position in row (0, 1 or 2)
  const column = tableIndex % 3;
  
  // Calculate number of tables in current row
  const startOfRow = row * 3;
  const endOfRow = Math.min(startOfRow + 3, totalTables);
  const tablesInThisRow = endOfRow - startOfRow;
  
  // Determine width based on number of tables in row
  // Adjust width considering gaps (1rem) between elements
  let width: string;
  if (tablesInThisRow === 1) {
    // One table takes full width
    width = '100%';
  } else if (tablesInThisRow === 2) {
    // Two tables divide width in half considering gap
    width = 'calc(50% - 0.5rem)'; // 50% minus half the gap
  } else {
    // Three tables divide width into three parts considering gaps
    width = 'calc(33.333% - 0.667rem)'; // 33.33% minus 2/3 of gap
  }
  
  return {
    width,
    row,
    column,
  };
};
