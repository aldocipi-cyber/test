import "./App.css";
import { Home } from "./Home";
import { Department } from "./Department";
import { Employee } from "./Employee";
import { BrowserRouter, Route, Switch, NavLink, Redirect } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-mark">PD</div>
            <div>
              <div className="brand-name">PeopleDesk</div>
              <div className="brand-sub">HR Platform</div>
            </div>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section-label">Overview</div>
            <NavLink exact to="/home" className="sidebar-link" activeClassName="active">
              <i className="bi bi-house-door"></i>
              Dashboard
            </NavLink>

            <div className="nav-section-label">Manage</div>
            <NavLink to="/department" className="sidebar-link" activeClassName="active">
              <i className="bi bi-diagram-3"></i>
              Departments
            </NavLink>
            <NavLink to="/employee" className="sidebar-link" activeClassName="active">
              <i className="bi bi-person-badge"></i>
              Employees
            </NavLink>
          </nav>
        </aside>

        <main className="main">
          <header className="topbar">
            <span className="topbar-label">PeopleDesk — HR Management</span>
          </header>
          <div className="page-body">
            <Switch>
              <Route path="/home" component={Home} />
              <Route path="/department" component={Department} />
              <Route path="/employee" component={Employee} />
              <Redirect from="/" to="/home" />
            </Switch>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
