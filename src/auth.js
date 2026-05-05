// Register for the website
export function registration(app, db){
    app.post("/register", async (req, res) => {
        const {name, email, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const data = [name, email, hashedPassword, "user"];
        
        insertNewUser(db, userData);
    })
}

export function login(app, db){
    app.post("/login", (req, res) => {
        const {email, password} = req.body;

        checkUserExistence(email);
    })
}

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

export async function checkUserExistence(email){
    const sql = "SELECT * FROM users WHERE email = ?"

    await db.query(sql, [email], async (err, results) => {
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