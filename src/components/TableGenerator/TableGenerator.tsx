import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { showForm, hideForm } from '../../store/slices/uiSlice';
import CreateTableForm from '../CreateTableForm';
import './TableGenerator.css';

const TableGenerator: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isFormVisible } = useSelector((state: RootState) => state.ui);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleCreateTableClick = () => {
    if (isFormVisible) {
      dispatch(hideForm());
    } else {
      dispatch(showForm());
    }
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
          {/* Tables will be rendered here in later tasks */}
        </div>
      </div>
    </div>
  );
};

export default TableGenerator;
