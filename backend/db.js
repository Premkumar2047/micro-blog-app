
const mysql = require("mysql2");

const db = mysql.createPool({
    host: "127.0.0.1",
    port: 3306,
    user: "microblog_app",
    password: process.env.DB_PASSWORD,
    database: "micro_blog",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
        console.error("❌ MySQL Connection Failed:", err.code, err.message);
    } else {
        console.log("✅ Connected to MySQL Database successfully!");
        connection.release();
    }
});

module.exports = db;
