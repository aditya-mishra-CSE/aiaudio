import React, { createContext, useState } from 'react';

export const IDCardContext = createContext();

export const IDCardProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    empId: '',
    photo: '',
  });

  return (
    <IDCardContext.Provider value={{ formData, setFormData }}>
      {children}
    </IDCardContext.Provider>
  );
};
