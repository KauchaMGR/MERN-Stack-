
import { Link, Outlet } from "react-router-dom";

function DashboardLayouts() {

  return (
    <div>

      <h2>Student Management System</h2>

      <nav>
        <Link to="/dashboard">Dashboard</Link>
        {" | "}
        <Link to="/dashboard/students">Students</Link>
        {" | "}
        <Link to="/dashboard/faculty">Faculty</Link>
        {" | "}
        <Link to="/dashboard/attendance">Attendance</Link>
        {" | "}
        <Link to="/dashboard/settings">Settings</Link>
      </nav>

      <hr />

      <main>
        <h2>Outlet implementation</h2>
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayouts;