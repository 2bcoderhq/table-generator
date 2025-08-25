import type { TableData, TableConfig } from './table.types';

// Redux state interfaces
export interface TablesState {
  items: TableData[];
  nextId: number;
}

export interface UIState {
  isFormVisible: boolean;
  selectedTableId: string | null;
}

// Root state interface
export interface RootState {
  tables: TablesState;
  ui: UIState;
}

// Action payload types for Redux
export interface CellUpdatePayload {
  tableId: string;
  rowId: string;
  columnId: string;
  value: string;
}

export interface AddTablePayload extends TableConfig {}

export interface CopyTablePayload {
  tableId: string;
}

export interface SelectTablePayload {
  tableId: string;
}

export interface ReorderTablesPayload {
  activeId: string;
  overId: string;
}
