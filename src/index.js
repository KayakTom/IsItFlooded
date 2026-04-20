let connections = [];

const API = require("./api.js");
const DB = require("./init_db.js")

const path = require("path");
const express = require("express");
const http = require("http");

const app = express();
const fs = require("fs").promises;

const Database = require("better-sqlite3");
const db = new Database('IIFStationData.db');

const { Server } = require("socket.io");
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: process.env.NODE_ENV == "production" ? false :
        ["http://localhost:5500", "http://127.0.0.1:5500"]
    }
});

app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 5500;

io.on("connection", connected);

server.listen(PORT, () => {
    console.log(`CORS-enabled web server is listening on port ${PORT}`);
});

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

async function floodWarnings(){
    const floodWarningOutputFilepath = "flood_warning_data/warning_data.json";
    const floodAreaOutputFilepath = "flood_warning_data/area_data.json";
    const walesFloodWarningOutputFilepath = "flood_warning_data/wales_warning_data.json"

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
    // data variable isn't of type string...
    await API.walesFloodWarningData()
    .then(function(data){
        console.log(JSON.stringify(data["features"]))
        try{
            fs.writeFile(walesFloodWarningOutputFilepath, JSON.stringify(data["features"], null, 4), 'utf-8');
            console.log(`Data written to ${walesFloodWarningOutputFilepath} as JSON`);
        }
        catch (e){
            console.log("Error writing to JSON", e);
        }
    })
    
}

async function extractFloodData(){
    const floodWarningOutputFilepath = "flood_warning_data/warning_data.json";
    const floodAreaOutputFilepath = "flood_warning_data/area_data.json";
    const walesFloodWarningOutputFilepath = "flood_warning_data/wales_warning_data.json"
    let warningData, areaData, floodData = [];

    await floodWarnings();

    const rawWarningData = await fs.readFile(floodWarningOutputFilepath, 'utf-8');
    console.log("Warning data read");

    try {
        warningData = JSON.parse(rawWarningData);
        console.log("Parse Successful")
    }
    catch (e){
        console.log("Parsing Error, going to retry... ");
        const rawWarningData = await fs.readFile(floodWarningOutputFilepath, 'utf-8');
        await new Promise(res => setTimeout(res, 50));
        warningData = JSON.parse(rawWarningData);
    }

    const rawAreaData = await fs.readFile(floodAreaOutputFilepath, 'utf-8');
    console.log("Area data read");
    try {
        areaData = JSON.parse(rawAreaData);
        console.log("Parse Successful")
    }
    catch (e){
        console.log("Parsing Error, going to retry... ");
        const rawAreaData = await fs.readFile(floodAreaOutputFilepath, 'utf-8');
        await new Promise(res => setTimeout(res, 50));
        areaData = JSON.parse(rawAreaData);
    }

    const rawWalesData = await fs.readFile(walesFloodWarningOutputFilepath, 'utf-8')
    console.log("Wales data read")
    try {
        walesData = JSON.parse(rawWalesData);
        console.log("Parse Successful")
    }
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
                    area: warningData[i].eaAreaName,
                    longitude: areaData[j].long,
                    latitude: areaData[j].lat,
                    severity: warningData[i].severityLevel,
                    time: new Date(),
                }
                floodData.push(data);
            }
        }
    }

    for (let i = 0; i < walesData.length; i++){
        let data = {
            id: walesData[i].properties["FWACODE"],
            longitude: walesData[i].geometry["coordinates"][0],
            latitude: walesData[i].geometry["coordinates"][1],
            severity: walesData[i].properties["SEVERITYVALUE"],
            time: new Date()
        }
        floodData.push(data);
    }

    return floodData;
}

function database(){
    DB.main(db, API);
}
