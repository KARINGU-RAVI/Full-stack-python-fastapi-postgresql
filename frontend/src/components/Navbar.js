import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" to="/">
          Employee Management
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            View Employees
          </NavLink>
          <NavLink to="/add">Add Employee</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
