import React, { useState } from "react";

const defaultForm = {
  first_name: "",
  last_name: "",
  email: "",
  phone_number: "",
  department: "",
  designation: "",
  salary: "",
  date_of_joining: "",
  employment_status: "Active",
};

const EmployeeForm = ({ initialData = {}, onSubmit, loading, submitLabel }) => {
  const [form, setForm] = useState({ ...defaultForm, ...initialData });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.first_name.trim()) nextErrors.first_name = "First name is required";
    if (!form.last_name.trim()) nextErrors.last_name = "Last name is required";
    if (!form.email.trim()) nextErrors.email = "Email is required";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      ...form,
      salary: form.salary === "" ? null : Number(form.salary),
      date_of_joining: form.date_of_joining || null,
      phone_number: form.phone_number || null,
      department: form.department || null,
      designation: form.designation || null,
      employment_status: form.employment_status || "Active",
    };

    onSubmit(payload);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>First Name</label>
        <input
          name="first_name"
          value={form.first_name}
          onChange={handleChange}
        />
        {errors.first_name && <span className="error">{errors.first_name}</span>}
      </div>
      <div className="form-row">
        <label>Last Name</label>
        <input
          name="last_name"
          value={form.last_name}
          onChange={handleChange}
        />
        {errors.last_name && <span className="error">{errors.last_name}</span>}
      </div>
      <div className="form-row">
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div className="form-row">
        <label>Phone Number</label>
        <input
          name="phone_number"
          value={form.phone_number}
          onChange={handleChange}
        />
      </div>
      <div className="form-row">
        <label>Department</label>
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
        />
      </div>
      <div className="form-row">
        <label>Designation</label>
        <input
          name="designation"
          value={form.designation}
          onChange={handleChange}
        />
      </div>
      <div className="form-row">
        <label>Salary</label>
        <input
          name="salary"
          type="number"
          step="0.01"
          value={form.salary}
          onChange={handleChange}
        />
      </div>
      <div className="form-row">
        <label>Date of Joining</label>
        <input
          name="date_of_joining"
          type="date"
          value={form.date_of_joining || ""}
          onChange={handleChange}
        />
      </div>
      <div className="form-row">
        <label>Status</label>
        <select
          name="employment_status"
          value={form.employment_status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
};

export default EmployeeForm;
