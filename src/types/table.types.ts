// Core table data structures
export interface TableData {
  id: string;
  name: string;
  createdAt: Date;
  columns: ColumnConfig[];
  rows: RowData[];
}

export interface ColumnConfig {
  id: string;
  name: string;
  type: 'text' | 'number' | 'select';
  options?: string[];
  required?: boolean;
}

export interface RowData {
  id: string;
  cells: Record<string, string>;
}

export interface TableConfig {
  name: string;
  columns: Omit<ColumnConfig, 'id'>[];
  initialRows?: number;
  initialData?: Record<string, string>[];
}

export interface GridPosition {
  width: string;
  row: number;
  column: number;
}

// Utility types for grid positioning
export type GridWidth = '100%' | '50%' | '33.33%';

export interface GridCalculationResult {
  positions: GridPosition[];
  totalRows: number;
}

// Form-related types
export interface CreateTableFormData {
  name: string;
  columns: Array<{
    name: string;
    type: ColumnConfig['type'];
    options?: string[];
  }>;
  initialRows: number;
}
