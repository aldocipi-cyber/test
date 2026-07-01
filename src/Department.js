import React, { Component } from "react";
import { variables } from "./Variables.js";

export class Department extends Component {
  constructor(props) {
    super(props);

    this.state = {
      departments: [],
      modalTitle: "",
      DepartmentName: "",
      DepartmentId: 0,

      DepartmentIdFilter: "",
      DepartmentNameFilter: "",
      departmentsWithoutFilter: [],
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

  FilterFn() {
    var DepartmentIdFilter = this.state.DepartmentIdFilter;
    var DepartmentNameFilter = this.state.DepartmentNameFilter;

    var filteredData = this.state.departmentsWithoutFilter.filter(
      function (el) {
        return (
          el.DepartmentId.toString()
            .toLowerCase()
            .includes(DepartmentIdFilter.toString().trim().toLowerCase()) &&
          el.DepartmentName.toString()
            .toLowerCase()
            .includes(DepartmentNameFilter.toString().trim().toLowerCase())
        );
      },
    );

    this.setState({ departments: filteredData });
  }

  sortResult(prop, asc) {
    var sortedData = this.state.departmentsWithoutFilter.sort(function (a, b) {
      if (asc) {
        return a[prop] > b[prop] ? 1 : a[prop] < b[prop] ? -1 : 0;
      } else {
        return b[prop] > a[prop] ? 1 : b[prop] < a[prop] ? -1 : 0;
      }
    });

    this.setState({ departments: sortedData });
  }

  changeDepartmentIdFilter = (e) => {
    this.setState({ DepartmentIdFilter: e.target.value }, () => this.FilterFn());
  };
  changeDepartmentNameFilter = (e) => {
    this.setState({ DepartmentNameFilter: e.target.value }, () => this.FilterFn());
  };

  refreshList() {
    fetch(variables.API_URL + "department")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ departments: data, departmentsWithoutFilter: data });
      });
  }

  componentDidMount() {
    this.refreshList();
  }

  changeDepartmentName = (e) => {
    this.setState({ DepartmentName: e.target.value });
  };

  addClick() {
    this.setState({
      modalTitle: "Add Department",
      DepartmentId: 0,
      DepartmentName: "",
    });
  }
  editClick(dep) {
    this.setState({
      modalTitle: "Edit Department",
      DepartmentId: dep.DepartmentId,
      DepartmentName: dep.DepartmentName,
    });
  }

  createClick() {
    fetch(variables.API_URL + "department", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        DepartmentName: this.state.DepartmentName,
      }),
    })
      .then((res) => res.json())
      .then(
        () => {
          this.closeModal();
          this.showToast("Department added successfully");
          this.refreshList();
        },
        () => {
          this.showToast("Failed to add department. Please try again.", "error");
        },
      );
  }

  updateClick() {
    fetch(variables.API_URL + "department", {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        DepartmentId: this.state.DepartmentId,
        DepartmentName: this.state.DepartmentName,
      }),
    })
      .then((res) => res.json())
      .then(
        () => {
          this.closeModal();
          this.showToast("Department updated successfully");
          this.refreshList();
        },
        () => {
          this.showToast("Failed to update department. Please try again.", "error");
        },
      );
  }

  deleteClick(id) {
    if (window.confirm("Are you sure you want to delete this department?")) {
      fetch(variables.API_URL + "department/" + id, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then(
          () => {
            this.showToast("Department deleted successfully");
            this.refreshList();
          },
          () => {
            this.showToast("Failed to delete department. Please try again.", "error");
          },
        );
    }
  }

  render() {
    const { departments, modalTitle, DepartmentId, DepartmentName, toast } =
      this.state;

    return (
      <div>
        <div className="page-hd">
          <h1>Departments</h1>
          <p>Organize and manage your company's departments.</p>
        </div>

        <div className="tbl-card">
          <div className="tbl-toolbar">
            <span className="tbl-toolbar-title">All Departments</span>
            <button
              type="button"
              className="btn btn-primary"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
              onClick={() => this.addClick()}
            >
              <i className="bi bi-plus-lg" style={{ marginRight: 6 }}></i>
              Add Department
            </button>
          </div>

          <div className="tbl-scroll">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>
                    <div className="th-controls">
                      <input
                        className="tbl-filter"
                        onChange={this.changeDepartmentIdFilter}
                        placeholder="Filter…"
                      />
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => this.sortResult("DepartmentId", true)}
                        title="Sort ascending"
                      >
                        <i className="bi bi-arrow-down"></i>
                      </button>
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => this.sortResult("DepartmentId", false)}
                        title="Sort descending"
                      >
                        <i className="bi bi-arrow-up"></i>
                      </button>
                    </div>
                    Department ID
                  </th>
                  <th>
                    <div className="th-controls">
                      <input
                        className="tbl-filter"
                        onChange={this.changeDepartmentNameFilter}
                        placeholder="Filter…"
                      />
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => this.sortResult("DepartmentName", true)}
                        title="Sort ascending"
                      >
                        <i className="bi bi-arrow-down"></i>
                      </button>
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => this.sortResult("DepartmentName", false)}
                        title="Sort descending"
                      >
                        <i className="bi bi-arrow-up"></i>
                      </button>
                    </div>
                    Department Name
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((dep) => (
                  <tr key={dep.DepartmentId}>
                    <td style={{ fontVariantNumeric: "tabular-nums", color: "var(--muted)" }}>
                      #{dep.DepartmentId}
                    </td>
                    <td style={{ fontWeight: 500 }}>{dep.DepartmentName}</td>
                    <td>
                      <button
                        type="button"
                        className="act-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                        onClick={() => this.editClick(dep)}
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        type="button"
                        className="act-btn del"
                        onClick={() => this.deleteClick(dep.DepartmentId)}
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
                <div className="input-group mb-3">
                  <span className="input-group-text">DepartmentName</span>
                  <input
                    type="text"
                    className="form-control"
                    value={DepartmentName}
                    onChange={this.changeDepartmentName}
                  />
                </div>

                {DepartmentId === 0 ? (
                  <button
                    type="button"
                    className="btn btn-primary float-start"
                    onClick={() => this.createClick()}
                  >
                    Create
                  </button>
                ) : null}

                {DepartmentId !== 0 ? (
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
