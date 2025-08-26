import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { showForm, hideForm } from '../../store/slices/uiSlice';
import { copyTable, updateCell, reorderTables } from '../../store/slices/tablesSlice';
import CreateTableForm from '../CreateTableForm';
import TablesGrid from '../TablesGrid';
import './TableGenerator.css';

/**
 * TableGenerator - main application container for managing tables
 * 
 * This component is the root component of the application and manages:
 * - Showing/hiding table creation form
 * - Handling table copying events
 * - Updating cell content
 * - Reordering tables via drag & drop
 * - Closing form when clicking outside its area
 */

const TableGenerator: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isFormVisible } = useSelector((state: RootState) => state.ui);
  const { items: tables } = useSelector((state: RootState) => state.tables);
  const dropdownRef = useRef<HTMLDivElement>(null);

  /**
   * Toggles visibility of table creation form
   * If form is visible - hides it, if hidden - shows it
   */
  const handleCreateTableClick = () => {
    if (isFormVisible) {
      dispatch(hideForm());
    } else {
      dispatch(showForm());
    }
  };

  /**
   * Handles table copying by its ID
   * @param tableId - ID of table to copy
   */
  const handleCopyTable = (tableId: string) => {
    dispatch(copyTable({ tableId }));
  };

  /**
   * Handles updating cell content
   * @param tableId - table ID
   * @param rowId - row ID
   * @param columnId - column ID
   * @param value - new cell value
   */
  const handleCellUpdate = (tableId: string, rowId: string, columnId: string, value: string) => {
    dispatch(updateCell({ tableId, rowId, columnId, value }));
  };

  /**
   * Handles reordering tables via drag & drop
   * @param activeId - ID of dragged table
   * @param overId - ID of table being dragged over
   */
  const handleReorderTables = (activeId: string, overId: string) => {
    dispatch(reorderTables({ activeId, overId }));
  };

  /**
   * Closes table creation form when clicking outside its area
   * Adds and removes event listener for clicks outside form
   */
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
        <TablesGrid
          tables={tables}
          onCopy={handleCopyTable}
          onCellUpdate={handleCellUpdate}
          onReorder={handleReorderTables}
        />
      </div>
    </div>
  );
};

export default TableGenerator;
