const express = require('express');
const Pool = require("pg").Pool;
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json()); // Add this line to parse JSON requests

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "signup",
  password: "mysqlpassword",
  port: 5432,
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT id, role FROM login WHERE email = $1 AND password = $2";
    pool.query(sql, [email, password], (err, data) => {
        if (err) {
            console.error('Error executing query:', err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
        if (data.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        const user = data.rows[0];
        const role = user.role;
        const userId = user.id;
        return res.json({ role, userId });
    });
});

app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;

    const sql = "INSERT INTO login (name, email, password) VALUES ($1, $2, $3)";
    const values = [name, email, password];

    pool.query(sql, values, (err, data) => {
        if (err) {
            console.error('Error executing query:', err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
        return res.json(data.rows);
    });
});

app.get('/tasks/:studentId', (req, res) => {
    const studentId = req.params.studentId;
    const sql = "SELECT * FROM student_tasks WHERE student_id = $1";
    pool.query(sql, [studentId], (err, data) => {
        if (err) {
            console.error('Error executing query:', err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
        return res.json(data.rows);
    });
});

app.listen(8081, () => {
    console.log("Server is running on port 8081");
});
