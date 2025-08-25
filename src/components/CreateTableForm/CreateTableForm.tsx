import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTable } from '../../store/slices/tablesSlice';
import { hideForm } from '../../store/slices/uiSlice';
import './CreateTableForm.css';

interface CreateTableFormProps {
  onSubmit?: (data: any) => void;
}

const CreateTableForm: React.FC<CreateTableFormProps> = ({ onSubmit }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    age: '',
    city: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create table configuration based on the form
    const tableConfig = {
      name: 'Sample Table',
      columns: [
        { name: 'Name', type: 'text' as const },
        { name: 'Surname', type: 'text' as const },
        { name: 'Age', type: 'number' as const },
        { name: 'City', type: 'select' as const, options: ['New York', 'London', 'Paris', 'Tokyo'] },
      ],
      initialRows: 4,
      initialData: [formData], // Pass the form data as initial row
    };

    // Call external onSubmit if provided (for testing)
    if (onSubmit) {
      onSubmit(tableConfig);
    }

    // Dispatch Redux action
    dispatch(addTable(tableConfig));
    dispatch(hideForm());

    // Reset form
    setFormData({
      name: '',
      surname: '',
      age: '',
      city: '',
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="create-table-form-dropdown">
      <form onSubmit={handleSubmit} className="form-fields">
        <div className="form-column">
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Name"
          />

          <input
            id="surname"
            type="text"
            value={formData.surname}
            onChange={(e) => handleInputChange('surname', e.target.value)}
            placeholder="Surname"
          />

          <input
            id="age"
            type="number"
            value={formData.age}
            onChange={(e) => handleInputChange('age', e.target.value)}
            placeholder="Age"
          />

          <select
            id="city"
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            className="city-select"
          >
            <option value="" disabled>City</option>
            <option value="New York">New York</option>
            <option value="London">London</option>
            <option value="Paris">Paris</option>
            <option value="Tokyo">Tokyo</option>
          </select>

          <button type="submit" className="add-btn">
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTableForm;