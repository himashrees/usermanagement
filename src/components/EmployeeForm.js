import React, { useState } from "react";
import employeeService from "../services/employeeServicemployeeService";

function EmployeeForm() {

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: ""
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await employeeService.createEmployee(employee);
      alert("Employee Added Successfully");

      setEmployee({
        name: "",
        email: "",
        department: ""
      });

    } catch (error) {
      alert("Error adding employee");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Employee</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={employee.name}
        onChange={handleChange}
        required
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={employee.email}
        onChange={handleChange}
        required
      />

      <br /><br />

      <input
        type="text"
        name="department"
        placeholder="Enter Department"
        value={employee.department}
        onChange={handleChange}
        required
      />

      <br /><br />

      <button type="submit">Save Employee</button>
    </form>
  );
}

export default EmployeeForm;
