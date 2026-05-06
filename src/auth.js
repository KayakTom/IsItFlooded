// Insert a new user into the database
export async function insertNewUser(db, userData){
    const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)"
    await db.promise().query(sql, userData, (err) => {
        if (err) {
            return res.json({success: false, message: "Email already exists"});
        }
        else{
            res.json({success: true});
        }
    });
}

// Check if a user already exists
export async function checkUserExistence(email, db){
    const sql = "SELECT * FROM users WHERE email = ?"

    await db.promise().query(sql, [email], async (err, results) => {
        if (err || results.length === 0){
            return res.json({success: false, message: "Invalid email or password"});
        }

        const user = results[0];
        const match = await bcrypt.compare(password, user.password);

        if(!match){
            return res.json({success: false, message: "Invalid email or password"});
        }
    })
}