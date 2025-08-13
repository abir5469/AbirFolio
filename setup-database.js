const mysql = require('mysql2');
const config = require('./config');

async function setupDatabase() {
  try {
    console.log('Setting up database...');
    
    // Connect to MySQL server (without specifying database)
    const connection = mysql.createConnection({
      host: config.database.host,
      user: config.database.user,
      password: config.database.password,
      port: config.database.port
    });

    // Create database if it doesn't exist
    await connection.promise().query(`CREATE DATABASE IF NOT EXISTS ${config.database.database}`);
    console.log(`✅ Database '${config.database.database}' created/verified`);
    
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
    console.log('✅ Contacts table created/verified');
    
    // Test insert
    const testData = {
      name: 'Test User',
      email: 'test@example.com',
      message: 'This is a test message to verify the database is working.'
    };
    
    const [result] = await connection.promise().query(
      'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)',
      [testData.name, testData.email, testData.message]
    );
    console.log(`✅ Test message inserted with ID: ${result.insertId}`);
    
    // Clean up test data
    await connection.promise().query('DELETE FROM contacts WHERE id = ?', [result.insertId]);
    console.log('✅ Test data cleaned up');
    
    connection.end();
    console.log('\n🎉 Database setup completed successfully!');
    console.log('You can now start the server with: npm start');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    console.log('\nTroubleshooting tips:');
    console.log('1. Make sure MySQL is running');
    console.log('2. Check your database credentials in config.js');
    console.log('3. Ensure MySQL user has CREATE privileges');
    process.exit(1);
  }
}

setupDatabase(); 