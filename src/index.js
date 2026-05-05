let connections = [];

// Acquires the respective nodeJS packages
const API = require("./api.js");
const DB = require("./init_db.js");
const AUTH = require("./auth.js");

const path = require("path");
const express = require("express");
const http = require("http");

const app = express();
app.use(express.json());
const fs = require("fs").promises;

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

console.log("Registration...")
AUTH.registration(app, databaseConnection);
AUTH.login(app, databaseConnection);

// Connects the frontend "public" folder to the backend server
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 5500;

// Callback function for if a client is connected
io.on("connection", connected);

// States that the server is operational
server.listen(PORT, () => {
    console.log(`CORS-enabled web server is listening on port ${PORT}`);
});

// Connects to the database to perform the database actions - Should be repeated if we need database queries elsewhere
databaseConnection.connect(function (err){
    if(err) throw err;

    console.log("Connected");
})

database(databaseConnection);

// The defined callback function for the connected client
async function connected(socket){
    connections.push(socket.id);
    
    console.log(socket.id, "has connected");

    // Acquires the send data and exponentially waits until it is completed
    let sendData = await extractFloodData();
    
    // Sends the data to the warnings event for the front end to use
    socket.emit("warnings", sendData);

    // Updates the flood warning data every hour (3.6 million milliseconds)
    setInterval(
        async function () {
            console.log("Interval Working")
            // Acquires the send data and exponentially waits until it is completed
            let sendData = await extractFloodData();
            
            // Sends the data to the warnings event for the front end to use
            socket.emit("warnings", sendData);
        },
        3600000
    );
}

// Flood warning data acquisition into the respective JSON files
async function floodWarnings(){
    const floodWarningOutputFilepath = "flood_warning_data/warning_data.json";
    const floodAreaOutputFilepath = "flood_warning_data/area_data.json";
    const walesFloodWarningOutputFilepath = "flood_warning_data/wales_warning_data.json"

    // Writes the englandFloodWarningData into the respective flood warning files
    await API.englandFloodWarningData()
    .then(function(data) {
        try{
            fs.writeFile(floodWarningOutputFilepath, JSON.stringify(data["items"], null, 4), 'utf-8');
            console.log(`Data written to ${floodWarningOutputFilepath} as JSON`);
        }
        catch (e){
            console.log("Error writing to JSON", e);
        }
    })
    await API.floodAreaData()
    .then(function(data) {
        try{
            fs.writeFile(floodAreaOutputFilepath, JSON.stringify(data["items"], null, 4), 'utf-8');
            console.log(`Data written to ${floodAreaOutputFilepath} as JSON`);
        }
        catch (e){
            console.log("Error writing to JSON", e);
        }
    });
    
    // Writes the walesFloodWarningData into the respective flood warning file
    // Passes through the API key to access the API endpoint
    await API.walesFloodWarningData(apiKey)
    .then(function(data){
        try{
            fs.writeFile(walesFloodWarningOutputFilepath, JSON.stringify(data["features"], null, 4), 'utf-8');
            console.log(`Data written to ${walesFloodWarningOutputFilepath} as JSON`);
        }
        catch (e){
            console.log("Error writing to JSON", e);
        }
    })
    
}

// Extracts the flood data from all of the respective flood warning data files
async function extractFloodData(){
    const floodWarningOutputFilepath = "flood_warning_data/warning_data.json";
    const floodAreaOutputFilepath = "flood_warning_data/area_data.json";
    const walesFloodWarningOutputFilepath = "flood_warning_data/wales_warning_data.json"
    let warningData, areaData, floodData = [];

    // Exponentially waits for the flood warning data to be acquired
    await floodWarnings();

    const rawWarningData = await fs.readFile(floodWarningOutputFilepath, 'utf-8');
    console.log("Warning data read");

    // Attempts to obtain the raw flood warning data
    try {
        warningData = JSON.parse(rawWarningData);
        console.log("Parse Successful")
    }
    // Attempts again after 50ms time period
    catch (e){
        console.log("Parsing Error, going to retry... ");
        const rawWarningData = await fs.readFile(floodWarningOutputFilepath, 'utf-8');
        await new Promise(res => setTimeout(res, 50));
        warningData = JSON.parse(rawWarningData);
    }

    const rawAreaData = await fs.readFile(floodAreaOutputFilepath, 'utf-8');
    console.log("Area data read");
    // Attempts to obtain the raw flood area data
    try {
        areaData = JSON.parse(rawAreaData);
        console.log("Parse Successful")
    }
    // Attempts again after 50ms time period
    catch (e){
        console.log("Parsing Error, going to retry... ");
        const rawAreaData = await fs.readFile(floodAreaOutputFilepath, 'utf-8');
        await new Promise(res => setTimeout(res, 50));
        areaData = JSON.parse(rawAreaData);
    }

    const rawWalesData = await fs.readFile(walesFloodWarningOutputFilepath, 'utf-8')
    console.log("Wales data read")
    // Attempts to obtain the raw wales flood warning data
    try {
        walesData = JSON.parse(rawWalesData);
        console.log("Parse Successful")
    }
    // Attempts again after 50ms time period
    catch(e){
        console.log("Parsing Error, going to retry...");
        const rawWalesData = await fs.readFile(walesFloodWarningOutputFilepath, 'utf-8')
        await new Promise(res => setTimeout(res, 50));
        walesData = JSON.parse(rawWalesData)
    }

    // Loops through and compares the warning and flood area IDs and if there is ones that are the same, it places the data in the format for the data variable
    // Not all flood warnings are acquired as not all have an area data, therefore need to figure out how to get those longs and lats that don't have area data
    for (let i = 0; i < warningData.length; i++){
        for (let j = 0; j < areaData.length; j++){
            if (warningData[i].floodAreaID == areaData[j].fwdCode){
                let data = {
                    id: warningData[i].floodAreaID,
                    longitude: areaData[j].long,
                    latitude: areaData[j].lat,
                    severity: warningData[i].severityLevel,
                }
                floodData.push(data);
            }
        }
    }

    // Organises the wales flood warning data into the dictionary's elements
    // Adds the dictionary instance into the array of flood data
    for (let i = 0; i < walesData.length; i++){
        let data = {
            id: walesData[i].properties["FWACODE"],
            longitude: walesData[i].geometry["coordinates"][0],
            latitude: walesData[i].geometry["coordinates"][1],
            severity: walesData[i].properties["SEVERITYVALUE"]
        }
        floodData.push(data);
    }

    return floodData;
}

function database(databaseConnection){
    DB.main(databaseConnection, API);
}
