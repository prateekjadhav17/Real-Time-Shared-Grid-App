import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io();

export function useSocket(setGrid) {
    const [leaderboard, setLeaderboard] = useState([]);
    const [isJoined, setIsJoined] = useState(false);

    useEffect(() => {
        socket.on("initial-grid", (serverGrid) => {
            setGrid(serverGrid);
        });

        socket.on("cell-updated", ({ index, value }) => {
            setGrid((prev) => {
                const updated = [...prev];
                updated[index] = value;
                return updated;
            });
        });

        socket.on("leaderboard-update", (data) => {
            setLeaderboard(data);
        });

        return () => {
            socket.off("initial-grid");
            socket.off("cell-updated");
            socket.off("leaderboard-update");
        };
    }, [setGrid]);

    const joinGame = (name) => {
        socket.emit("join-game", name);
        setIsJoined(true);
    };

    const claimCell = (index) => {
        if (!isJoined) return;
        socket.emit("claim-cell", index);
    };

    return { claimCell, joinGame, leaderboard, isJoined };
}
