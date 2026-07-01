import React, { Component } from "react";
import { Link } from "react-router-dom";
import { variables } from "./Variables.js";

export class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      employeeCount: "—",
      departmentCount: "—",
    };
  }

  componentDidMount() {
    fetch(variables.API_URL + "employee")
      .then((r) => r.json())
      .then((data) => this.setState({ employeeCount: data.length }))
      .catch(() => this.setState({ employeeCount: "—" }));

    fetch(variables.API_URL + "department")
      .then((r) => r.json())
      .then((data) => this.setState({ departmentCount: data.length }))
      .catch(() => this.setState({ departmentCount: "—" }));
  }

  render() {
    const { employeeCount, departmentCount } = this.state;

    return (
      <div>
        <div className="page-hd">
          <h1>Dashboard</h1>
          <p>Your organization at a glance.</p>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon blue">
              <i className="bi bi-person-badge"></i>
            </div>
            <div className="stat-num">{employeeCount}</div>
            <div className="stat-lbl">Total Employees</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <i className="bi bi-diagram-3"></i>
            </div>
            <div className="stat-num">{departmentCount}</div>
            <div className="stat-lbl">Departments</div>
          </div>
        </div>

        <div className="quick-actions">
          <Link to="/employee" className="quick-card">
            <div className="quick-card-icon stat-icon blue">
              <i className="bi bi-person-plus"></i>
            </div>
            <div>
              <div className="quick-card-title">Add Employee</div>
              <div className="quick-card-desc">Create a new employee record</div>
            </div>
            <i className="bi bi-arrow-right quick-card-arrow"></i>
          </Link>

          <Link to="/department" className="quick-card">
            <div className="quick-card-icon stat-icon green">
              <i className="bi bi-building"></i>
            </div>
            <div>
              <div className="quick-card-title">Manage Departments</div>
              <div className="quick-card-desc">View and edit departments</div>
            </div>
            <i className="bi bi-arrow-right quick-card-arrow"></i>
          </Link>
        </div>
      </div>
    );
  }
}
