import type { TableData } from './table.types';

// Redux state interfaces
export interface TablesState {
  items: TableData[];
  nextId: number;
}

export interface UIState {
  isFormVisible: boolean;
  selectedTableId: string | null;
}
