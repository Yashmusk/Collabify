import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import routes from "./routes.js";
import http from "http";
import { Server } from "socket.io";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Mongo + Port
const MONGO_URI = "mongodb://localhost:27017/collabify";
const PORT = 5000;

// Routes
app.use("/api/auth", routes);

// ---------------- SOCKET.IO SETUP ----------------
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Vite frontend
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);
  
  // Track the current room for this socket
  let currentRoom = null;

  socket.on("join_chat", (chatId) => {
    // Leave previous room if exists
    if (currentRoom && currentRoom !== chatId) {
      socket.leave(currentRoom);
      console.log(`User ${socket.id} left room: ${currentRoom}`);
    }
    // Join new room
    socket.join(chatId);
    currentRoom = chatId;
    console.log(`User ${socket.id} joined room: ${chatId}`);
  });

  socket.on("send_message", (data) => {
    if (!data.chatId) {
      console.log("❌ chatId missing");
      return;
    }

    if (!data.sender) {
      console.log("❌ sender missing");
      return;
    }

    console.log("Message received:", data);
    // Only emit to the specific room
    io.to(data.chatId).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});


// ------------------------------------------------

// DB connect
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected ✔"))
  .catch((err) => console.log("MongoDB Error ❌", err));

// IMPORTANT: listen on http server (not app)
server.listen(PORT, () =>
  console.log(`Server running on PORT ${PORT}`)
);
