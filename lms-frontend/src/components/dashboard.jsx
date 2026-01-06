function Dashboard() {
  return (
    <div className="dashboard-card">
      <h1>Dashboard</h1>
      <p>Welcome to the LMS system</p>

      <div className="stats">
        <div className="stat-box">
          <h2>120</h2>
          <span>Users</span>
        </div>
        <div className="stat-box">
          <h2>10</h2>
          <span>Courses</span>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
