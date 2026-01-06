function Sidebar({ setPage }) {
  return (
    <div className="sidebar">
      <p onClick={() => setPage("users")}>Users</p>
      <p onClick={() => setPage("profile")}>Profile</p>
      <p onClick={() => setPage("courses")}>Courses</p>
    </div>
  );
}

export default Sidebar;
