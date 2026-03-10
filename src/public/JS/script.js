const socket = io("ws://localhost:5500");

socket.on("warnings", markerCreation); // Doesn't work because markerCreation isn't defined before this runs