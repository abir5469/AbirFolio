const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const config = require('./config');
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (so the site is available at http://localhost:3000)
app.use(express.static(path.join(__dirname)));

// Create connection pool for better performance
const pool = mysql.createPool({
  host: config.database.host,
  user: config.database.user,
  password: config.database.password,
  database: config.database.database,
  port: config.database.port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection and create database/table if needed
async function initializeDatabase() {
  try {
    // First connect without specifying database
    const connection = mysql.createConnection({
      host: config.database.host,
      user: config.database.user,
      password: config.database.password,
      port: config.database.port
    });

    // Create database if it doesn't exist
    await connection.promise().query(`CREATE DATABASE IF NOT EXISTS ${config.database.database}`);
    console.log(`Database '${config.database.database}' is ready`);
    
    // Use the database
    await connection.promise().query(`USE ${config.database.database}`);
    
    // Create contacts table if it doesn't exist
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS contacts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await connection.promise().query(createTableQuery);
    console.log('Contacts table is ready');
    
    connection.end();
  } catch (error) {
    console.error('Database initialization error (server will still start):', error);
  }
}

// Initialize database on startup
initializeDatabase();

app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;
  
  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      message: 'All fields are required.' 
    });
  }
  
  if (name.trim().toLowerCase() === 'your name' ||
      email.trim().toLowerCase() === 'your email' ||
      message.trim().toLowerCase() === 'your message') {
    return res.status(400).json({ 
      success: false, 
      message: 'Please fill in all fields with actual content.' 
    });
  }

  try {
    const [result] = await pool.promise().query(
      'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)',
      [name.trim(), email.trim(), message.trim()]
    );
    
    console.log('Message saved to database:', { id: result.insertId, name, email });
    
    res.json({ 
      success: true, 
      message: 'Message sent successfully!' 
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Database error. Please try again later.' 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Database: ${config.database.host}:${config.database.port}/${config.database.database}`);
  console.log(`Open the site at: http://localhost:${PORT}/`);
});