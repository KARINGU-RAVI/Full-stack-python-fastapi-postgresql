import React from "react";

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
  return (
    <div className="employee-card">
      <div className="employee-main">
        <h3>
          {employee.first_name} {employee.last_name}
        </h3>
        <p>{employee.email}</p>
        <p>
          {employee.department || "Unassigned"} | {employee.designation || "N/A"}
        </p>
        <span className={`status ${employee.employment_status}`}>
          {employee.employment_status}
        </span>
      </div>
      <div className="employee-actions">
        <button className="btn" onClick={() => onEdit(employee.id)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(employee.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default EmployeeCard;
