const mysql = require("mysql2");

// XAMPP MySQL Connection
const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "", // XAMPP ka default password blank hota hai
    database: "micro_blog",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
        console.error("❌ MySQL Connection Failed:", err.message);
    } else {
        console.log(" Connected to MySQL Database successfully! ✅");
        connection.release();
    }
});

module.exports = db;