import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { showForm, hideForm } from '../../store/slices/uiSlice';
import { copyTable, updateCell } from '../../store/slices/tablesSlice';
import CreateTableForm from '../CreateTableForm';
import TableComponent from '../TableComponent';
import './TableGenerator.css';

const TableGenerator: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isFormVisible } = useSelector((state: RootState) => state.ui);
  const { items: tables } = useSelector((state: RootState) => state.tables);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleCreateTableClick = () => {
    if (isFormVisible) {
      dispatch(hideForm());
    } else {
      dispatch(showForm());
    }
  };

  const handleCopyTable = (tableId: string) => {
    dispatch(copyTable({ tableId }));
  };

  const handleCellUpdate = (tableId: string, rowId: string, columnId: string, value: string) => {
    dispatch(updateCell({ tableId, rowId, columnId, value }));
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        dispatch(hideForm());
      }
    };

    if (isFormVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isFormVisible, dispatch]);

  return (
    <div className="table-generator">
      <div className="table-generator__header">
        <div className="header-top">
          <div className="header-left">
            <div className="create-table-dropdown" ref={dropdownRef}>
              <button 
                className="create-table-btn"
                onClick={handleCreateTableClick}
                type="button"
              >
                Create table
              </button>
              {isFormVisible && (
                <div className="dropdown-form">
                  <CreateTableForm />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="table-generator__content">
        <div className="tables-container">
          {tables.length === 0 ? (
            <div className="empty-state">
              <p>No tables created yet. Click "Create table" to get started!</p>
            </div>
          ) : (
            tables.map((table) => (
              <TableComponent
                key={table.id}
                table={table}
                onCopy={handleCopyTable}
                onCellUpdate={handleCellUpdate}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TableGenerator;
