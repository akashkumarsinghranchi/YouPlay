const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
io.on("connection", (socket) => {
  socket.on("sync-play", (data) => socket.broadcast.emit("sync-play", data));
});
server.listen(4000, () => console.log("YouPlay Sync Server on :4000"));
