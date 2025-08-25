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
}

export interface GridPosition {
  width: string;
  row: number;
  column: number;
}
