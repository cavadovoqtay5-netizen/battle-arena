const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

const rooms = new Map();

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  do {
    code = Array.from({length: 5}, () => chars[Math.floor(Math.random()*chars.length)]).join("");
  } while (rooms.has(code));
  return code;
}

function cleanPlayer(p) {
  return {
    id: p.id, name: p.name, x: p.x, z: p.z,
    rot: p.rot, hp: p.hp, color: p.color
  };
}

io.on("connection", socket => {
  socket.on("createRoom", ({name}) => {
    const code = makeCode();
    const player = {
      id: socket.id, name: String(name || "Player 1").slice(0,16),
      x: -5, z: 0, rot: 0, hp: 100, color: "#45b7ff"
    };
    rooms.set(code, {players: new Map([[socket.id, player]])});
    socket.join(code);
    socket.data.room = code;
    socket.emit("roomCreated", {code, playerId: socket.id});
    socket.emit("roomState", {players: [cleanPlayer(player)]});
  });

  socket.on("joinRoom", ({code, name}) => {
    code = String(code || "").trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return socket.emit("joinError", "Bu otaq tapılmadı.");
    if (room.players.size >= 2) return socket.emit("joinError", "Otaq artıq doludur.");
    const player = {
      id: socket.id, name: String(name || "Player 2").slice(0,16),
      x: 5, z: 0, rot: Math.PI, hp: 100, color: "#ffb347"
    };
    room.players.set(socket.id, player);
    socket.join(code);
    socket.data.room = code;
    socket.emit("joinedRoom", {code, playerId: socket.id});
    io.to(code).emit("roomState", {players: [...room.players.values()].map(cleanPlayer)});
  });

  socket.on("playerUpdate", data => {
    const code = socket.data.room;
    const room = rooms.get(code);
    if (!room || !room.players.has(socket.id)) return;
    const p = room.players.get(socket.id);
    p.x = Math.max(-42, Math.min(42, Number(data.x) || 0));
    p.z = Math.max(-42, Math.min(42, Number(data.z) || 0));
    p.rot = Number(data.rot) || 0;
    socket.to(code).emit("playerMoved", cleanPlayer(p));
  });

  socket.on("energyShot", ({targetId}) => {
    const code = socket.data.room;
    const room = rooms.get(code);
    if (!room || !room.players.has(socket.id) || !room.players.has(targetId)) return;
    const shooter = room.players.get(socket.id);
    const target = room.players.get(targetId);
    // Simple server-side range check for the arcade energy projectile.
    const distance = Math.hypot(shooter.x - target.x, shooter.z - target.z);
    if (distance > 13 || target.hp <= 0) return;
    target.hp = Math.max(0, target.hp - 20);
    io.to(code).emit("playerHealth", {id: target.id, hp: target.hp});
    if (target.hp === 0) io.to(code).emit("roundOver", {winner: shooter.name});
  });

  socket.on("restartRound", () => {
    const code = socket.data.room;
    const room = rooms.get(code);
    if (!room) return;
    for (const p of room.players.values()) p.hp = 100;
    io.to(code).emit("roundRestart", [...room.players.values()].map(cleanPlayer));
  });

  socket.on("disconnect", () => {
    const code = socket.data.room;
    const room = rooms.get(code);
    if (!room) return;
    room.players.delete(socket.id);
    socket.to(code).emit("opponentLeft");
    if (room.players.size === 0) rooms.delete(code);
    else io.to(code).emit("roomState", {players: [...room.players.values()].map(cleanPlayer)});
  });
});

server.listen(PORT, () => console.log(`Battle Arena running on port ${PORT}`));
