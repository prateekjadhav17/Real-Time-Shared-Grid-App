const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

const GRID_SIZE = 20;
let grid = Array(GRID_SIZE * GRID_SIZE).fill(null);

function generateRandomColor() {
    return (
        "#" +
        Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, "0")
    );
}

const users = {};

io.on("connection", (socket) => {
    console.log("usr conected:", socket.id);

    socket.lastClickTime = 0;

    socket.on("join-game", (name) => {
        const color = generateRandomColor();
        users[socket.id] = { name, color, score: 0, online: true };

        socket.emit("initial-grid", grid);
        io.emit("leaderboard-update", getLeaderboard());
    });

    socket.on("claim-cell", (index) => {
        if (!users[socket.id]) return;

        const now = Date.now();

        if (now - socket.lastClickTime < 1000) {
            return;
        }

        socket.lastClickTime = now;

        if (index < 0 || index >= grid.length) return;

        const previousOwnerSocketId = grid[index]?.owner;

        if (previousOwnerSocketId && users[previousOwnerSocketId]) {
            users[previousOwnerSocketId].score = Math.max(0, users[previousOwnerSocketId].score - 1);
        }

        grid[index] = {
            owner: socket.id,
            color: users[socket.id].color,
        };

        users[socket.id].score += 1;

        io.emit("cell-updated", {
            index,
            value: grid[index],
        });

        io.emit("leaderboard-update", getLeaderboard());
    });


    socket.on("disconnect", () => {
        console.log("User disconected:", socket.id);
        if (users[socket.id]) {
            users[socket.id].online = false;
        }
        io.emit("leaderboard-update", getLeaderboard());
    });
});

function getLeaderboard() {
    return Object.values(users)
        .filter(user => user.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);
}

app.use(express.static(path.join(__dirname, "../client/f-end/dist")));

app.get((req, res) => {
    res.sendFile(path.join(__dirname, "../client/f-end/dist/index.html"));
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`server runing on port ${PORT}`);
});
