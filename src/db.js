const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
    host: "127.0.0.1",        
    user: "isitfloodedUser",
    password: process.env.DB_PASS,
    database: "isitflooded"
});

db.connect(err => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL");
});

module.exports = db;