const mysql = require('mysql2');

// Create a connection to MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: '',    
  database: 'hrms_db'
});

// Connect to MySQL
db.connect((error) => {
  if (error) {
    console.error('Database connection failed:', error);
  } else {
    console.log('Connected to MySQL database');
  }
});

module.exports = db;
