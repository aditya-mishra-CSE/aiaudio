import React, { useContext } from 'react';
import { IDCardContext } from '../context/IDCardContext';

const IDCardForm = () => {
  const { formData, setFormData } = useContext(IDCardContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setFormData({ ...formData, photo: imageUrl });
  };

  return (
    <div className="form-section">
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
      />
      <input
        type="text"
        name="designation"
        placeholder="Enter Designation"
        value={formData.designation}
        onChange={handleChange}
      />
      <input
        type="text"
        name="empId"
        placeholder="Enter Employee ID"
        value={formData.empId}
        onChange={handleChange}
      />
      <input type="file" accept="image/*" onChange={handlePhotoChange} />
    </div>
  );
};

export default IDCardForm;
























// const reader = new FileReader();
//     reader.onloadend = () => {
//       setFormData({ ...formData, photo: reader.result });
//     };
//     reader.readAsDataURL(file);