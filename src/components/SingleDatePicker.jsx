import React, { useState } from 'react';
import DatePicker from 'react-datepicker'; 
import 'react-datepicker/dist/react-datepicker.css'; 
const SingleDatePicker = () => {
  
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Select a Date</h2>

      <DatePicker
        showIcon
        selected={selectedDate}             
        onChange={(date) => setSelectedDate(date)} 
        dateFormat="dd/MM/yyyy"             
        placeholderText="Click to select a date" 
        popperPlacement="bottom-start"
      />
      {selectedDate && (
        <p style={{ marginTop: '10px' }}>
           You selected: {selectedDate.toLocaleDateString()}
        </p>
      )}
    </div>
  );
};

export default SingleDatePicker;
