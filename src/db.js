const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",        
    user: "root",
    password: "Lozjea#8",
    database: "IsItFlooded"
});

db.connect(err => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL");
});

module.exports = db;