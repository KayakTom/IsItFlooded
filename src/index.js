let connections = [];

const API = require("./api.js");

const path = require("path");
const express = require("express");
const http = require("http");

const app = express();
const fs = require("fs");

const floodWarningOutputFilepath = "warning_data.json"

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

    API.floodWarningData()
    .then(function(data) {
        console.log(data);
        // Can be replaced with database commands to insert into a database, but probably do it after writing to the file as done below
        fs.writeFile(floodWarningOutputFilepath, JSON.stringify(data["items"], null, 4), 'utf-8', () => {
            console.log(`Data written to ${floodWarningOutputFilepath} as JSON`)
        })
    });
}