import React, { useContext, useRef } from 'react';
import { IDCardContext } from '../context/IDCardContext';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const IDCardPreview = () => {
  const { formData } = useContext(IDCardContext);
    const cardRef = useRef(); // reference to the ID card element

  // Function to download as JPG
  const handleDownloadJPG = async () => {
    const element = cardRef.current;
    const canvas = await html2canvas(element);
    const dataURL = canvas.toDataURL('image/jpeg');

    // Create a temporary link to download
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = 'id_card.jpg';
    link.click();
  };

  // Function to download as PDF
  const handleDownloadPDF = async () => {
    const element = cardRef.current;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: [canvas.width, canvas.height]
    });

    pdf.addImage(imgData, 'PNG', 0, 0);
    pdf.save('id_card.pdf');
  };


  return (
    <div className="idcard-preview">
      <div className="idcard-box" ref={cardRef}>
        <h3>Uneecops</h3>
        {formData.photo && (
          <img src={formData.photo} alt="User" className="photo" />
        )}
        <p><strong>Name:</strong> {formData.name || 'N/A'}</p>
        <p><strong>Designation:</strong> {formData.designation || 'N/A'}</p>
        <p><strong>Employee ID:</strong> {formData.empId || 'N/A'}</p>
      </div>
      <div style={{ marginTop: '10px',display: 'flex',flexDirection: 'column', }}>
        <button onClick={handleDownloadJPG}>Download as JPG</button>
        <button onClick={handleDownloadPDF}>Download as PDF</button>
      </div>
    </div>
  );
};

export default IDCardPreview;
