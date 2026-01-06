const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());


let employees = [
  { id: 1, name: "Arun", role: "Developer", salary: 30000 },
  { id: 2, name: "Priya", role: "Tester", salary: 25000 }
];

app.get("/employees", (req, res) => {
  res.json(employees);
});


app.get("/employees/:id", (req, res) => {
  const emp = employees.find(e => e.id === parseInt(req.params.id));
  if (!emp) {
    return res.status(404).json({ message: "Employee not found" });
  }
  res.json(emp);
});

app.post("/employees", (req, res) => {
  const { name, role, salary } = req.body;

  const newEmployee = {
    id: employees.length + 1,
    name,
    role,
    salary
  };

  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

app.put("/employees/:id", (req, res) => {
  const emp = employees.find(e => e.id === parseInt(req.params.id));
  if (!emp) {
    return res.status(404).json({ message: "Employee not found" });
  }

  emp.name = req.body.name || emp.name;
  emp.role = req.body.role || emp.role;
  emp.salary = req.body.salary || emp.salary;

  res.json(emp);
});

app.delete("/employees/:id", (req, res) => {
  employees = employees.filter(e => e.id !== parseInt(req.params.id));
  res.json({ message: "Employee deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
