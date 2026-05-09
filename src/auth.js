// Initialise the authentication system
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

// Insert a new user into the database
function insertNewUser(db){
    return async function (req, res) {
        const {name, email, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const data = [name, email, hashedPassword, "user"];

        const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)"
        db.query(sql, data, (err) => {
            if (err) {
                return function(req, res) {
                    res.json({success: false, message: "Email already exists"});
                }
            }
            else{
                res.json({success: true});
            }
        });
    }
}

// Check if a user already exists
function checkUserExistence(db){
    return async function (req, res) {
        const {email, password} = req.body;

        const sql = "SELECT * FROM users WHERE email = ?"

        db.query(sql, [email], async (err, results) => {
            if (err || results.length === 0){
                res.json({success: false, message: "Invalid email or password"});
            }

            else{
                const user = results[0];
                const match = await bcrypt.compare(password, user.password);
                
                if(!match){
                    res.json({success: false, message: "Invalid email or password"});
                }
                else{
                    res.json({success: true, message: "Valid email or password"});
                }
            }
        })
    }
}

module.exports = {checkUserExistence, insertNewUser}