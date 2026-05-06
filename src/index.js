let connections = [];

// Acquires the respective nodeJS packages
const API = require("./api.js");
const DB = require("./init_db.js");
const AUTH = require("./auth.js");

const path = require("path");
const express = require("express");
const cors = require("cors")
const http = require("http");

const app = express();

require("dotenv").config();
const apiKey = process.env.API_KEY;

// Initialises the server with CORS availability
const { Server } = require("socket.io");
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: process.env.NODE_ENV == "production" ? false :
        ["http://localhost:5500", "http://127.0.0.1:5500"]
    }
});

// Initialises the database
const mysql = require("mysql2");
const dbPass = process.env.DB_PASS;

let databaseConnection = mysql.createConnection({
    host:"127.0.0.1",
    user:"isitfloodedUser",
    password: dbPass,
    database: "isitflooded"
});

// Initialise the authentication system
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

// Connects the frontend "public" folder to the backend server
app.use(express.static(path.join(__dirname, "public")));

// Enables CORS for the middleware
app.use(cors({origin: process.env.NODE_ENV == "production" ? false :
        ["http://localhost:5500", "http://127.0.0.1:5500"]
    }));

// Enables use of JSON for express
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Connects to the database to perform the database actions - Should be repeated if we need database queries elsewhere
databaseConnection.connect(function (err){
    if(err) throw err;

    console.log("Connected");
})
database(databaseConnection);

// Applies the POST requests for the frontend specific pages
app.post("/register", async (req, res) => {
    const {name, email, password} = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const data = [name, email, hashedPassword, "user"];
    
    AUTH.insertNewUser(databaseConnection, data);
});

app.post("/login", (req, res) => {
    console.log(req.body);
    const {email, password} = req.body;

    AUTH.checkUserExistence(email, databaseConnection);
});

// Callback function for if a client is connected
io.on("connection", connected);

// States that the server is operational
server.listen(PORT, () => {
    console.log(`CORS-enabled web server is listening on port ${PORT}`);
});

// The defined callback function for the connected client
async function connected(socket){
    connections.push(socket.id);
    console.log(socket.id, "has connected");

    // Acquires the send data and exponentially waits until it is completed
    let sendData = await extractFloodData(databaseConnection);
    
    // Sends the data to the warnings event for the front end to use
    socket.emit("warnings", sendData);

    // Updates the flood warning data every hour (3.6 million milliseconds)
    setInterval(
        async function () {
            // Acquires the send data and exponentially waits until it is completed
            let sendData = await extractFloodData(databaseConnection);
            
            // Sends the data to the warnings event for the front end to use
            socket.emit("warnings", sendData);
        },
        3600000
    );
}

// Extracts the flood data from the database
async function extractFloodData(db){
    let floodData = [];

    const {createWarningRepository} = require("./database/repositories/warning");
    const {createAreaRepository} = require("./database/repositories/area");

    const warnings = await createWarningRepository(db).getAll();
    const areas = await createAreaRepository(db).getAll();

    // Loops through and compares the warning and flood area IDs and if there is ones that are the same, it places the data in the format for the data variable
    // Not all flood warnings are acquired as not all have an area data, therefore need to figure out how to get those longs and lats that don't have area data
    for (let i = 0; i < warnings.length; i++){
        for (let j = 0; j < areas.length; j++){
            if (warnings[i].flood_area_id == areas[j].fwd_code){
                let data = {
                    id: warnings[i].flood_area_id,
                    longitude: areas[j].longitude,
                    latitude: areas[j].latitude,
                    severity: warnings[i].severity,
                }
                floodData.push(data);
            }
        }
    }

    // Organises the wales flood warning data into the dictionary's elements
    // Adds the dictionary instance into the array of flood data
    // for (let i = 0; i < walesData.length; i++){
    //     let data = {
    //         id: walesData[i].properties["FWACODE"],
    //         longitude: walesData[i].geometry["coordinates"][0],
    //         latitude: walesData[i].geometry["coordinates"][1],
    //         severity: walesData[i].properties["SEVERITYVALUE"]
    //     }
    //     floodData.push(data);
    // }

    return floodData;
}

function database(databaseConnection){
    DB.main(databaseConnection, API);
}
