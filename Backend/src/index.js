const express = require('express');
const db = require('../database.js');
const authRoutes = require('./auth');
const authMiddleware = require('./authMiddleware');
const createLog = require('./logger');

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use(authMiddleware);

app.get('/employees', (req, res) => {
  db.query("SELECT * FROM employees", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post('/employees', (req, res) => {
  const employeeId = req.body.id;
  const fname = req.body.first_name;
  const lname = req.body.last_name;
  const mail = req.body.email;
  const mobile = req.body.phone;

  const query = `
    INSERT INTO employees (id, first_name, last_name, email, phone)
    VALUES (${employeeId}, '${fname}', '${lname}', '${mail}', '${mobile}')
  `;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err });
    createLog(req.user.user_id, req.user.organisation_id, "CREATE_EMPLOYEE", `Employee ID: ${employeeId}`);
    res.json({ message: "Employee added successfully!" });
  });
});

app.put('/employees/:id', (req, res) => {
  const id = req.params.id;
  const fname = req.body.first_name;
  const lname = req.body.last_name;
  const mail = req.body.email;
  const mobile = req.body.phone;

  const query = `
    UPDATE employees
    SET first_name='${fname}', last_name='${lname}', email='${mail}', phone='${mobile}'
    WHERE id=${id}
  `;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err });
    createLog(req.user.user_id, req.user.organisation_id, "UPDATE_EMPLOYEE", `Employee ID: ${id}`);
    res.json({ message: "Employee updated successfully!" });
  });
});

app.delete('/employees/:id', (req, res) => {
  const id = req.params.id;

  const query = `
    DELETE FROM employees WHERE id=${id}
  `;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err });
    createLog(req.user.user_id, req.user.organisation_id, "DELETE_EMPLOYEE", `Employee ID: ${id}`);
    res.json({ message: "Employee deleted successfully!" });
  });
});

app.get('/teams', (req, res) => {
  db.query("SELECT * FROM teams", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.get('/teams/:teamId/employees', (req, res) => {
  const teamId = req.params.teamId;

  const query = `
    SELECT e.id, e.first_name, e.last_name, e.email, e.phone
    FROM employees e
    JOIN employee_teams et ON e.id = et.employee_id
    WHERE et.team_id = ${teamId}
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post('/teams', (req, res) => {
  const teamId = req.body.id;
  const name = req.body.name;
  const desc = req.body.description;

  const query = `
    INSERT INTO teams (id, name, description)
    VALUES (${teamId}, '${name}', '${desc}')
  `;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err });
    createLog(req.user.user_id, req.user.organisation_id, "CREATE_TEAM", `Team ID: ${teamId}`);
    res.json({ message: "Team added successfully!" });
  });
});

app.put('/teams/:id', (req, res) => {
  const id = req.params.id;
  const name = req.body.name;
  const desc = req.body.description;

  const query = `
    UPDATE teams
    SET name='${name}', description='${desc}'
    WHERE id=${id}
  `;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err });
    createLog(req.user.user_id, req.user.organisation_id, "UPDATE_TEAM", `Team ID: ${id}`);
    res.json({ message: "Team updated successfully!" });
  });
});

app.delete('/teams/:id', (req, res) => {
  const id = req.params.id;

  const query = `
    DELETE FROM teams WHERE id=${id}
  `;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err });
    createLog(req.user.user_id, req.user.organisation_id, "DELETE_TEAM", `Team ID: ${id}`);
    res.json({ message: "Team deleted successfully!" });
  });
});

app.post('/teams/:teamId/assign', (req, res) => {
  const teamId = req.params.teamId;
  const employeeId = req.body.employeeId;

  const query = `
    INSERT INTO employee_teams (id, employee_id, team_id)
    VALUES (${Date.now()}, ${employeeId}, ${teamId})
  `;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err });
    createLog(req.user.user_id, req.user.organisation_id, "ASSIGN_EMPLOYEE", `Emp: ${employeeId} -> Team: ${teamId}`);
    res.json({ message: "Employee assigned successfully!" });
  });
});

app.post('/teams/:teamId/unassign', (req, res) => {
  const teamId = req.params.teamId;
  const employeeId = req.body.employeeId;

  const query = `
    DELETE FROM employee_teams
    WHERE employee_id=${employeeId} AND team_id=${teamId}
  `;

  db.query(query, (err) => {
    if (err) return res.status(500).json({ error: err });
    createLog(req.user.user_id, req.user.organisation_id, "UNASSIGN_EMPLOYEE", `Emp: ${employeeId} - Team: ${teamId}`);
    res.json({ message: "Employee unassigned successfully!" });
  });
});

app.get('/logs', (req, res) => {
  const query = `
    SELECT * FROM logs
    ORDER BY timestamp DESC
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
