import type { GridPosition } from '../types';

/**
 * Calculate grid position for a table based on its index
 * Logic: 1 table = 100%, 2 tables = 50% each, 3 tables = 33.33% each
 * 4+ tables start new row
 */
export const calculateGridPosition = (
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _tableIndex: number,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _totalTables: number
): GridPosition => {
  // This will be implemented in a later task
  return {
    width: '100%',
    row: 0,
    column: 0,
  };
};
