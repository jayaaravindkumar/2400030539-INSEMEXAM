import React, { useState } from "react";

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    roll: "",
    email: "",
    branch: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Student Details:\n${JSON.stringify(formData, null, 2)}`);
  };

  return (
    <div>
      <h1>Student Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input name="name" value={formData.name} onChange={handleChange} required />
        <label>Roll No:</label>
        <input name="roll" value={formData.roll} onChange={handleChange} required />
        <label>Email:</label>
        <input name="email" value={formData.email} onChange={handleChange} required />
        <label>Branch:</label>
        <input name="branch" value={formData.branch} onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default StudentForm;
