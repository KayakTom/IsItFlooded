let connections = [];

const API = require("./api.js");
const DB = require("./init_db.js")

const path = require("path");
const express = require("express");
const http = require("http");

const app = express();
const fs = require("fs");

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

function connected(socket){
    connections.push(socket.id);
    
    console.log(socket.id, "has connected");

    floodWarnings();
    database();
}

function floodWarnings(){
    const floodWarningOutputFilepath = "flood_warning_data/warning_data.json"
    const floodAreaOutputFilepath = "flood_warning_data/area_data.json"

    API.floodWarningData()
    .then(function(data) {
        fs.writeFile(floodWarningOutputFilepath, JSON.stringify(data["items"], null, 4), 'utf-8', () => {
            console.log(`Data written to ${floodWarningOutputFilepath} as JSON`)
        })
    });

    API.floodAreaData()
    .then(function(data) {
        fs.writeFile(floodWarningOutputFilepath, JSON.stringify(data["items"], null, 4), 'utf-8', () => {
            console.log(`Data written to ${floodAreaOutputFilepath} as JSON`)
        })
    });


}

function database(){
    DB.main(db, API);
}
