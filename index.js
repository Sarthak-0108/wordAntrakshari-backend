// index.js (Server)
require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors()); // Allow cross-origin requests

const server = http.createServer(app);

// Initialize Socket.io with CORS permissions for your React app
const io = new Server(server, {
  cors: {
    origin: "https://word-antrakshari-frontend.vercel.app/", // Change to 3000 if using Create-React-App
    methods: ["GET", "POST"],
  },
});

// Listen for players connecting
io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // listen for word from frontend
  socket.on("send_word", (word) => {
    console.log("Received word:", word);

        io.emit("receive_word",word);

  });
  // Clean up when a player closes the game
  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(process.env.PORT || 4000, () => {
  console.log(`server runs`);
});
