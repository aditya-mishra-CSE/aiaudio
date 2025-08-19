
import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const RangeDatePicker = () => {
  const [range, setRange] = useState([null, null]);
  const [startDate, endDate] = range;

  return (
    <div style={{ padding: '20px' }}>
      <h3>Select a Date Range</h3>
      <DatePicker
        selectsRange
        startDate={startDate}
        endDate={endDate}
        onChange={(update) => setRange(update)}
        isClearable
        placeholderText="Choose a date range"
        dateFormat="dd/MM/yyyy"
        popperPlacement="top-start"
      />
       {startDate && endDate && (
        <p style={{ marginTop: '10px' }}>
           Range: {startDate.toLocaleDateString()} – {endDate.toLocaleDateString()}
        </p>
      )}
    </div>
    
  );
};

export default RangeDatePicker;




























// import React, { useState } from 'react';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';

// const RangeDatePicker = () => {
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);

//   return (
//     <div style={{ padding: '20px' }}>
//       <h3>Select Start and End Date</h3>

//       <div style={{ marginBottom: '10px' }}>
//         <label>Start Date: </label>
//         <DatePicker
//           showIcon
//           selected={startDate}
//           onChange={(date) => setStartDate(date)}
//           selectsStart
//           startDate={startDate}
//           endDate={endDate}
//           placeholderText="Select start date"
//         />
//       </div>

//       <div>
//         <label>End Date: </label>
//         <DatePicker
//           showIcon
//           selected={endDate}
//           onChange={(date) => setEndDate(date)}
//           selectsEnd
//           startDate={startDate}
//           endDate={endDate}
//           minDate={startDate}
//           placeholderText="Select end date"
//         />
//       </div>

//       {startDate && endDate && (
//         <p style={{ marginTop: '10px' }}>
//           📆 Range: {startDate.toLocaleDateString()} – {endDate.toLocaleDateString()}
//         </p>
//       )}
//     </div>
//   );
// };

// export default RangeDatePicker;
