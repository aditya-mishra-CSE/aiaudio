import React from 'react';
import { IDCardProvider } from '../context/IDCardContext';
import IDCardForm from './IdCardForm';
import IDCardPreview from './IdCardPreview';
const IDCardGenerator = () => {
  return (
    <IDCardProvider>
      <div className="idcard-container">
        <IDCardForm />
        <IDCardPreview />
      </div>
    </IDCardProvider>
  );
};

export default IDCardGenerator;
