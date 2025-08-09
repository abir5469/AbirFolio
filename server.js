const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // CHANGE THIS
  password: '8482', // CHANGE THIS
  database: 'portfolio' // Ensure this DB exists
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL');
});

app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (
    !name || !email || !message ||
    name.trim().toLowerCase() === 'your name' ||
    email.trim().toLowerCase() === 'your email' ||
    message.trim().toLowerCase() === 'your message'
  ) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }
  db.query(
    'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)',
    [name, email, message],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: 'Database error.' });
      }
      res.json({ success: true, message: 'Message sent successfully!' });
    }
  );
});

app.listen(3000, () => console.log('Server running on port 3000'));