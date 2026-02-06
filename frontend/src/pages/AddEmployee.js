import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { createEmployee } from "../services/api";

const AddEmployee = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (payload) => {
    try {
      setLoading(true);
      await createEmployee(payload);
      navigate("/");
    } catch (err) {
      setError("Unable to create employee. Check the email uniqueness.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="page-head">
        <div>
          <p className="eyebrow">New Profile</p>
          <h2 className="page-title">Add Employee</h2>
          <p className="page-subtitle">Capture details for a new team member.</p>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <EmployeeForm
        onSubmit={handleSubmit}
        loading={loading}
        submitLabel="Create Employee"
      />
    </section>
  );
};

export default AddEmployee;
