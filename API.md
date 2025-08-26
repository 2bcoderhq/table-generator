# API Documentation

## Components

### CreateTableForm

Form for creating new tables.

#### Props

```typescript
interface CreateTableFormProps {
  onSubmit?: (tableData: CreateTableData) => void;
}
```

#### Events

- `onSubmit` - called when form is submitted with new table data

#### Usage

```tsx
import { CreateTableForm } from './components/CreateTableForm';

<CreateTableForm onSubmit={handleTableCreation} />
```

### EditableCell

Editable table cell.

#### Props

```typescript
interface EditableCellProps {
  value: string;
  onValueChange: (newValue: string) => void;
  columnType: 'text' | 'number' | 'select';
  selectOptions?: string[];
  isEditing?: boolean;
  onEditStart?: () => void;
  onEditEnd?: () => void;
}
```

#### Events

- `onValueChange` - called when cell value changes
- `onEditStart` - called when editing starts
- `onEditEnd` - called when editing ends

#### Usage

```tsx
import { EditableCell } from './components/EditableCell';

<EditableCell
  value="Sample text"
  onValueChange={handleValueChange}
  columnType="text"
  onEditStart={handleEditStart}
  onEditEnd={handleEditEnd}
/>
```

### TableComponent

Main component for displaying a table.

#### Props

```typescript
interface TableComponentProps {
  table: TableData;
  onCellUpdate: (rowIndex: number, columnIndex: number, value: string) => void;
  onCopyTable: (tableId: string) => void;
  onPositionUpdate?: (newPosition: Position) => void;
  isDragging?: boolean;
  onDragStart?: (e: DragEvent) => void;
  onDragEnd?: (e: DragEvent) => void;
}
```

#### Events

- `onCellUpdate` - called when cell content is updated
- `onCopyTable` - called when table is copied
- `onPositionUpdate` - called when table position changes
- `onDragStart` - called when dragging starts
- `onDragEnd` - called when dragging ends

#### Usage

```tsx
import { TableComponent } from './components/TableComponent';

<TableComponent
  table={tableData}
  onCellUpdate={handleCellUpdate}
  onCopyTable={handleCopyTable}
  onPositionUpdate={handlePositionUpdate}
/>
```

### TableHeader

Table header with columns.

#### Props

```typescript
interface TableHeaderProps {
  columns: ColumnConfig[];
}
```

#### Usage

```tsx
import { TableHeader } from './components/TableComponent';

<TableHeader columns={table.columns} />
```

### TableBody

Table body with editable cells.

#### Props

```typescript
interface TableBodyProps {
  rows: RowData[];
  columns: ColumnConfig[];
  onCellUpdate: (rowIndex: number, columnIndex: number, value: string) => void;
}
```

#### Events

- `onCellUpdate` - called when cell content is updated

#### Usage

```tsx
import { TableBody } from './components/TableComponent';

<TableBody
  rows={table.rows}
  columns={table.columns}
  onCellUpdate={handleCellUpdate}
/>
```

### TablesGrid

Grid for placing tables.

#### Props

```typescript
interface TablesGridProps {
  tables: TableData[];
  onCellUpdate: (tableId: string, rowIndex: number, columnIndex: number, value: string) => void;
  onCopyTable: (tableId: string) => void;
  onPositionUpdate?: (tableId: string, newPosition: Position) => void;
}
```

#### Events

- `onCellUpdate` - called when cell content is updated in any table
- `onCopyTable` - called when table is copied
- `onPositionUpdate` - called when table position changes

#### Usage

```tsx
import { TablesGrid } from './components/TablesGrid';

<TablesGrid
  tables={tables}
  onCellUpdate={handleCellUpdate}
  onCopyTable={handleCopyTable}
  onPositionUpdate={handlePositionUpdate}
/>
```

### TableGenerator

Main application container.

#### Props

```typescript
interface TableGeneratorProps {
  // No external props - component manages its state through Redux
}
```

#### Usage

```tsx
import { TableGenerator } from './components/TableGenerator';

<TableGenerator />
```

## Redux Store

### RootState

```typescript
interface RootState {
  tables: TablesState;
  ui: UIState;
}
```

### TablesState

```typescript
interface TablesState {
  items: TableData[];
  selectedTableId: string | null;
}
```

### UIState

```typescript
interface UIState {
  showForm: boolean;
  selectedTableId: string | null;
}
```

## Actions

### Tables Slice

#### addTable
```typescript
interface AddTablePayload {
  table: Omit<TableData, 'id' | 'createdAt' | 'position'>;
}
```

#### copyTable
```typescript
interface CopyTablePayload {
  tableId: string;
}
```

#### updateCell
```typescript
interface UpdateCellPayload {
  tableId: string;
  rowIndex: number;
  columnIndex: number;
  value: string;
}
```

#### updateTablePosition
```typescript
interface UpdateTablePositionPayload {
  tableId: string;
  position: Position;
}
```

### UI Slice

#### toggleForm
```typescript
interface ToggleFormPayload {
  show: boolean;
}
```

#### selectTable
```typescript
interface SelectTablePayload {
  tableId: string | null;
}
```

## Data Types

### TableData
```typescript
interface TableData {
  id: string;
  name: string;
  columns: ColumnConfig[];
  rows: RowData[];
  createdAt: Date;
  position: Position;
}
```

### ColumnConfig
```typescript
interface ColumnConfig {
  id: string;
  name: string;
  type: 'text' | 'number' | 'select';
  selectOptions?: string[];
}
```

### RowData
```typescript
interface RowData {
  id: string;
  cells: string[];
}
```

### Position
```typescript
interface Position {
  x: number;
  y: number;
}
```

## Utilities

### grid.utils.ts

#### calculateGridPosition
```typescript
function calculateGridPosition(index: number, totalTables: number): Position
```

Calculates table position in grid based on index and total number of tables.

#### getGridTemplateColumns
```typescript
function getGridTemplateColumns(totalTables: number): string
```

Returns CSS Grid template columns for given number of tables.

### id.utils.ts

#### generateId
```typescript
function generateId(): string
```

Generates unique ID for tables, rows, and columns.

## Hooks

### useAppDispatch
```typescript
const dispatch = useAppDispatch();
```

Typed hook for dispatching Redux actions.

### useAppSelector
```typescript
const state = useAppSelector((state: RootState) => state.tables);
```

Typed hook for getting state from Redux store.

## Usage Examples

### Creating a New Table

```tsx
import { useAppDispatch } from './store';
import { addTable } from './store/slices/tablesSlice';

const dispatch = useAppDispatch();

const handleCreateTable = (tableData: CreateTableData) => {
  dispatch(addTable({ table: tableData }));
};
```

### Updating a Cell

```tsx
import { useAppDispatch } from './store';
import { updateCell } from './store/slices/tablesSlice';

const dispatch = useAppDispatch();

const handleCellUpdate = (tableId: string, rowIndex: number, columnIndex: number, value: string) => {
  dispatch(updateCell({ tableId, rowIndex, columnIndex, value }));
};
```

### Copying a Table

```tsx
import { useAppDispatch } from './store';
import { copyTable } from './store/slices/tablesSlice';

const dispatch = useAppDispatch();

const handleCopyTable = (tableId: string) => {
  dispatch(copyTable({ tableId }));
};
```

### Show/Hide Form

```tsx
import { useAppDispatch } from './store';
import { toggleForm } from './store/slices/uiSlice';

const dispatch = useAppDispatch();

const handleShowForm = () => {
  dispatch(toggleForm({ show: true }));
};

const handleHideForm = () => {
  dispatch(toggleForm({ show: false }));
};
```
