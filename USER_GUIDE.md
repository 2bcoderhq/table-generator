# Table Generator User Guide

## 🎯 Application Overview

Table Generator is a web application for creating and managing tables. You can create tables with configurable columns, edit data in real-time, copy tables, and organize them in an adaptive grid.

## 🚀 Getting Started

### First Launch

1. Open the application in your browser
2. Click the "Create Table" button to create your first table
3. Fill out the table creation form
4. Click "Create" to add the table

### Application Interface

The application consists of several main Additional Resourceselements:
- **"Create Table" button** - opens the form for creating a new table
- **Tables grid** - area for displaying created tables
- **Creation form** - interface for configuring a new table

## 📊 Creating Tables

### Step 1: Opening the Form

- Click the "Create Table" button at the top of the screen
- The table creation form will appear above the grid

### Step 2: Configuring the Table

#### Table Name
- Enter a unique name for your table
- The name is displayed in the table header

#### Column Configuration
- **Adding columns**: Click the "+" button to add a new column
- **Removing columns**: Click the "×" button next to a column to remove it
- **Column name**: Enter a name for each column
- **Data type**: Choose the data type for the column:
  - **Text** - for text data
  - **Number** - for numeric data
  - **Select** - for data with predefined options

#### Configuring "Select" Type
If you chose "Select" type for a column:
- Add selection options in the "Options" field
- Separate options with commas
- Example: "Yes, No, Maybe"

### Step 3: Creating the Table

- Click the "Create" button to add the table
- The table will automatically appear in the grid
- The creation form will close automatically

## ✏️ Editing Tables

### Editing Cells

#### Starting to Edit
- **Single click** on a cell to start editing
- The cell will become active and an input field will appear

#### Entering Data
- **Text columns**: Enter any text
- **Number columns**: Enter only numbers
- **Select columns**: Choose a value from the dropdown list

#### Completing Editing
- **Enter** - save changes and move to the next cell
- **Tab** - save changes and move to the next cell
- **Escape** - cancel changes and return to the original value
- **Click outside the cell** - save changes

### Adding Rows

- Click the "+" button at the bottom of the table
- A new row will appear with empty cells
- Fill the cells with necessary data

## 📋 Copying Tables

### Copying an Existing Table

1. Find the table you want to copy
2. Click the "Copy" button in the table header
3. The copied table will appear next to the original
4. The copied table name will contain "(Copy)"

### Copying Features

- **Structure**: All columns and their settings are copied
- **Data**: All existing data is copied
- **Position**: The table is placed in the next available grid position
- **Editing**: The copied table can be edited independently

## 🎨 Adaptive Grid

### Automatic Placement

The application automatically places tables in an adaptive grid:

- **1 table**: Takes 100% width
- **2 tables**: Each takes 50% width
- **3 tables**: Each takes 33.33% width
- **4+ tables**: Automatically wrap to a new row

### Responsive Behavior

- **Desktop**: Maximum number of tables per row
- **Tablet**: Adapted grid for medium screens
- **Mobile**: Vertical table arrangement

## 🖱️ Drag & Drop

### Dragging Tables

1. **Start dragging**: Press and hold the table header
2. **Dragging**: Move the table to the desired position
3. **Placement**: Release the table in the desired location

### Visual Feedback

- During dragging, the table becomes semi-transparent
- A drag cursor is shown
- The grid highlights to indicate possible positions

### Limitations

- Tables cannot be dragged outside the visible area
- Grid structure is preserved during dragging
- Automatic recalculation of positions after placement

## 🔧 Data Management

### Data Validation

- **Text columns**: Accept any text
- **Number columns**: Automatically check number validity
- **Select columns**: Limit choice to predefined options

### Data Saving

- All changes are saved automatically
- Data is stored in the application's local state
- Data persists when the page is refreshed

## 📱 Mobile Usage

### Touch Interface

- **Tap** to edit cells
- **Long press** to start dragging (on supported devices)
- **Swipe** to navigate through tables

### Adaptive Design

- Vertical table arrangement on small screens
- Touch-optimized button sizes
- Simplified navigation for mobile users

## ⌨️ Hotkeys

### Table Navigation

- **Tab** - move to next cell
- **Shift + Tab** - move to previous cell
- **Enter** - move to cell in next row
- **Shift + Enter** - move to cell in previous row

### Editing

- **F2** - start editing the active cell
- **Escape** - cancel editing
- **Ctrl + Z** - undo last action (if supported)

## 🚨 Troubleshooting

### Common Issues

#### Table Won't Create
- Check that all required fields are filled
- Ensure the table name is unique
- Verify that at least one column is added

#### Can't Edit Cells
- Make sure you're clicking on the cell, not the borders
- Check that the table is not locked
- Try refreshing the page

#### Drag & Drop Issues
- Ensure you're using a modern browser
- Check that JavaScript is enabled
- Try dragging the table to a different position

### Getting Help

If you encounter problems:
1. Check the browser console for errors
2. Try refreshing the page
3. Clear browser cache
4. Refer to developer documentation

## 🔮 Advanced Features

### Efficiency Tips

1. **Structure planning**: Plan table structure before creation
2. **Naming**: Use clear names for tables and columns
3. **Data types**: Choose correct data types for columns
4. **Organization**: Group related tables next to each other

### Best Practices

- Create tables with logical structure
- Use descriptive column names
- Regularly save important data
- Organize tables in logical order

## 📞 Support

### Getting Help

- **Documentation**: Study the API documentation for developers
- **GitHub Issues**: Report problems in the project repository
- **Community**: Join project discussions

### Feedback

Your feedback helps improve the application:
- Report found bugs
- Suggest new features
- Share ideas for interface improvements
