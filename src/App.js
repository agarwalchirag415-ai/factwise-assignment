import "./App.css";
import employeeData from "./data/employeeData";
import StatCards from "./components/StatCards";
import EmployeeGrid from "./components/EmployeeGrid";

function App() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Employee Dashboard</h1>
          <p className="dashboard-subtitle">
            Workforce Overview &middot; {employeeData.length} Employees
          </p>
        </div>
      </header>
      <main className="dashboard-main">
        <StatCards data={employeeData} />
        <EmployeeGrid data={employeeData} />
      </main>
    </div>
  );
}

export default App;
