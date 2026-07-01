import React, { Component } from "react";
import { variables } from "./Variables.js";

export class Employee extends Component {
  constructor(props) {
    super(props);

    this.state = {
      departments: [],
      employees: [],
      modalTitle: "",
      EmployeeId: 0,
      EmployeeName: "",
      Department: "",
      DateOfJoining: "",
      PhotoFileName: "anonymous.png",
      PhotoPath: variables.PHOTO_URL,
      toast: null,
    };
  }

  showToast(msg, type = "success") {
    this.setState({ toast: { msg, type } });
    setTimeout(() => this.setState({ toast: null }), 3500);
  }

  closeModal() {
    const modalEl = document.getElementById("exampleModal");
    const modal = window.bootstrap?.Modal?.getInstance(modalEl);
    if (modal) modal.hide();
  }

  refreshList() {
    fetch(variables.API_URL + "employee")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ employees: data });
      });

    fetch(variables.API_URL + "department")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ departments: data });
      });
  }

  componentDidMount() {
    this.refreshList();
  }

  changeEmployeeName = (e) => {
    this.setState({ EmployeeName: e.target.value });
  };
  changeDepartment = (e) => {
    this.setState({ Department: e.target.value });
  };
  changeDateOfJoining = (e) => {
    this.setState({ DateOfJoining: e.target.value });
  };

  addClick() {
    this.setState({
      modalTitle: "Add Employee",
      EmployeeId: 0,
      EmployeeName: "",
      Department: "",
      DateOfJoining: "",
      PhotoFileName: "anonymous.png",
    });
  }
  editClick(emp) {
    this.setState({
      modalTitle: "Edit Employee",
      EmployeeId: emp.EmployeeId,
      EmployeeName: emp.EmployeeName,
      Department: emp.Department,
      DateOfJoining: emp.DateOfJoining,
      PhotoFileName: emp.PhotoFileName,
    });
  }

  createClick() {
    fetch(variables.API_URL + "employee", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        EmployeeName: this.state.EmployeeName,
        Department: this.state.Department,
        DateOfJoining: this.state.DateOfJoining,
        PhotoFileName: this.state.PhotoFileName,
      }),
    })
      .then((res) => res.json())
      .then(
        () => {
          this.closeModal();
          this.showToast("Employee added successfully");
          this.refreshList();
        },
        () => {
          this.showToast("Failed to add employee. Please try again.", "error");
        },
      );
  }

  updateClick() {
    fetch(variables.API_URL + "employee", {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        EmployeeId: this.state.EmployeeId,
        EmployeeName: this.state.EmployeeName,
        Department: this.state.Department,
        DateOfJoining: this.state.DateOfJoining,
        PhotoFileName: this.state.PhotoFileName,
      }),
    })
      .then((res) => res.json())
      .then(
        () => {
          this.closeModal();
          this.showToast("Employee updated successfully");
          this.refreshList();
        },
        () => {
          this.showToast("Failed to update employee. Please try again.", "error");
        },
      );
  }

  deleteClick(id) {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      fetch(variables.API_URL + "employee/" + id, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then(
          () => {
            this.showToast("Employee deleted successfully");
            this.refreshList();
          },
          () => {
            this.showToast("Failed to delete employee. Please try again.", "error");
          },
        );
    }
  }

  imageUpload = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("file", e.target.files[0], e.target.files[0].name);

    fetch(variables.API_URL + "employee/savefile", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        this.setState({ PhotoFileName: data });
      });
  };

  render() {
    const {
      departments,
      employees,
      modalTitle,
      EmployeeId,
      EmployeeName,
      Department,
      DateOfJoining,
      PhotoPath,
      PhotoFileName,
      toast,
    } = this.state;

    return (
      <div>
        <div className="page-hd">
          <h1>Employees</h1>
          <p>Manage your organization's employee records.</p>
        </div>

        <div className="tbl-card">
          <div className="tbl-toolbar">
            <span className="tbl-toolbar-title">All Employees</span>
            <button
              type="button"
              className="btn btn-primary"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
              onClick={() => this.addClick()}
            >
              <i className="bi bi-plus-lg" style={{ marginRight: 6 }}></i>
              Add Employee
            </button>
          </div>

          <div className="tbl-scroll">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Date of Joining</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.EmployeeId}>
                    <td style={{ fontVariantNumeric: "tabular-nums", color: "var(--muted)" }}>
                      #{emp.EmployeeId}
                    </td>
                    <td style={{ fontWeight: 500 }}>{emp.EmployeeName}</td>
                    <td>{emp.Department}</td>
                    <td style={{ fontVariantNumeric: "tabular-nums" }}>{emp.DateOfJoining}</td>
                    <td>
                      <button
                        type="button"
                        className="act-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                        onClick={() => this.editClick(emp)}
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        type="button"
                        className="act-btn del"
                        onClick={() => this.deleteClick(emp.EmployeeId)}
                        title="Delete"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div
          className="modal fade"
          id="exampleModal"
          tabIndex="-1"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{modalTitle}</h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body">
                <div className="d-flex flex-row bd-highlight mb-3">
                  <div className="p-2 w-50 bd-highlight">
                    <div className="input-group mb-3">
                      <span className="input-group-text">Emp Name</span>
                      <input
                        type="text"
                        className="form-control"
                        value={EmployeeName}
                        onChange={this.changeEmployeeName}
                      />
                    </div>

                    <div className="input-group mb-3">
                      <span className="input-group-text">Department</span>
                      <select
                        className="form-select"
                        onChange={this.changeDepartment}
                        value={Department}
                      >
                        {departments.map((dep) => (
                          <option key={dep.DepartmentId}>
                            {dep.DepartmentName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="input-group mb-3">
                      <span className="input-group-text">DOJ</span>
                      <input
                        type="date"
                        className="form-control"
                        value={DateOfJoining}
                        onChange={this.changeDateOfJoining}
                      />
                    </div>
                  </div>
                  <div className="p-2 w-50 bd-highlight">
                    <img
                      width="250px"
                      height="250px"
                      src={PhotoPath + PhotoFileName}
                      alt={EmployeeName || "Employee photo"}
                    />
                    <input
                      className="m-2"
                      type="file"
                      onChange={this.imageUpload}
                    />
                  </div>
                </div>

                {EmployeeId === 0 ? (
                  <button
                    type="button"
                    className="btn btn-primary float-start"
                    onClick={() => this.createClick()}
                  >
                    Create
                  </button>
                ) : null}

                {EmployeeId !== 0 ? (
                  <button
                    type="button"
                    className="btn btn-primary float-start"
                    onClick={() => this.updateClick()}
                  >
                    Update
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {toast && (
          <div className={`toast-msg toast-${toast.type}`}>
            <i className={`bi bi-${toast.type === "success" ? "check-circle-fill" : "x-circle-fill"}`}></i>
            {toast.msg}
          </div>
        )}
      </div>
    );
  }
}
