let connections = [];

const path = require("path");
const express = require("express");
const http = require("http");

const app = express();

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
console.log("Yes");

server.listen(PORT, () => {
    console.log(`CORS-enabled web server is listening on port ${PORT}`);
});

function connected(socket){
    console.log("Yes");
    connections.push(socket.id);
    
    console.log(socket.id, "has connected");
}