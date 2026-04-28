const socket = io("ws://localhost:5500");

// Listens and waits for the warnings event to occur
socket.on("warnings", markerCreation);