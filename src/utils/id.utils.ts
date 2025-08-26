import { v4 as uuidv4 } from 'uuid';

/**
 * Generates unique identifier using UUID v4
 * 
 * UUID v4 is a standard for creating globally unique identifiers
 * that guarantees practically zero probability of collisions.
 * Used for creating unique IDs for tables, rows, and columns.
 * 
 * @returns string with unique UUID v4 identifier
 */
export const generateId = (): string => {
  return uuidv4();
};
