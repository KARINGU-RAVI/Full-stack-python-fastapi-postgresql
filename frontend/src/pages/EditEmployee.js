import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { getEmployee, updateEmployee } from "../services/api";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await getEmployee(id);
        setInitialData(response.data);
      } catch (err) {
        setError("Unable to load employee.");
      }
    };

    fetchEmployee();
  }, [id]);

  const handleSubmit = async (payload) => {
    try {
      setLoading(true);
      await updateEmployee(id, payload);
      navigate("/");
    } catch (err) {
      setError("Unable to update employee.");
    } finally {
      setLoading(false);
    }
  };

  if (!initialData) {
    return <p>Loading employee...</p>;
  }

  return (
    <section>
      <div className="page-head">
        <div>
          <p className="eyebrow">Profile Update</p>
          <h2 className="page-title">Edit Employee</h2>
          <p className="page-subtitle">Refine role, department, and status.</p>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <EmployeeForm
        initialData={initialData}
        onSubmit={handleSubmit}
        loading={loading}
        submitLabel="Save Changes"
      />
    </section>
  );
};

export default EditEmployee;
