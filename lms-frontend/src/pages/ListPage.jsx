function ListPage() {
  const courses = ["React", "Node", "Python", "Java"];

  return (
    <div className="dashboard-card">
      <h1>Courses</h1>
      <ul>
        {courses.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListPage;
