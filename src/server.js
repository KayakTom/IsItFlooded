const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const db = require("./db");
const nodemailer = require("nodemailer");

require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ⭐ Serve frontend files
app.use(express.static("public"));

// ⭐ Email transporter (use your real email + app password)
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "YOUR_EMAIL@gmail.com",
        pass: "YOUR_APP_PASSWORD"
    }
});

// ⭐ REGISTER
app.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, hashedPassword, "user"], (err) => {
        if (err) {
            return res.json({ success: false, message: "Email already exists" });
        }
        res.json({ success: true });
    });
});

// ⭐ LOGIN (Step 1: Password check → Send OTP)
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, results) => {
        if (err || results.length === 0) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        const user = results[0];
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        // ⭐ Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

        // ⭐ Save OTP to DB
        const updateSql = "UPDATE users SET otp_code = ?, otp_expires = ? WHERE id = ?";
        db.query(updateSql, [otp, expires, user.id]);

        // ⭐ Send OTP email
        const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

        // ⭐ Tell frontend to go to OTP page
        res.json({ success: true, message: "OTP sent", userId: user.id });
    });
});

// ⭐ VERIFY OTP (Step 2)
app.post("/verify-otp", (req, res) => {
    const { userId, otp } = req.body;

    const sql = "SELECT * FROM users WHERE id = ?";
    db.query(sql, [userId], (err, results) => {
        if (err || results.length === 0) {
            return res.json({ success: false, message: "User not found" });
        }

        const user = results[0];

        if (user.otp_code !== otp) {
            return res.json({ success: false, message: "Invalid OTP" });
        }

        if (new Date() > new Date(user.otp_expires)) {
            return res.json({ success: false, message: "OTP expired" });
        }

        // ⭐ Clear OTP after success
        const clearSql = "UPDATE users SET otp_code = NULL, otp_expires = NULL WHERE id = ?";
        db.query(clearSql, [userId]);

        // ⭐ Login complete
        res.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));