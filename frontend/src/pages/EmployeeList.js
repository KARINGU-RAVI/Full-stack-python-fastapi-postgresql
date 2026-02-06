import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeCard from "../components/EmployeeCard";
import { deleteEmployee, getEmployees } from "../services/api";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await getEmployees({ search, department });
      setEmployees(response.data);
    } catch (err) {
      setError("Unable to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search, department]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this employee?");
    if (!confirmed) return;

    try {
      await deleteEmployee(id);
      fetchEmployees();
    } catch (err) {
      setError("Unable to delete employee.");
    }
  };

  return (
    <section>
      <div className="page-head">
        <div>
          <p className="eyebrow">Employee Directory</p>
          <h2 className="page-title">Team Members</h2>
          <p className="page-subtitle">
            Review employee profiles, roles, and status at a glance.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/add")}>
          Add Employee
        </button>
      </div>

      <div className="toolbar">
        <input
          className="input"
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <input
          className="input"
          placeholder="Filter by department"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        />
      </div>

      {error && <p className="error">{error}</p>}

      {loading && <p>Loading employees...</p>}

      <div className="employee-grid">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onEdit={(id) => navigate(`/edit/${id}`)}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {!loading && !employees.length && <p>No employees found.</p>}
    </section>
  );
};

export default EmployeeList;
