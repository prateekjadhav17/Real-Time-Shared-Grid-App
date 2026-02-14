import { useState } from "react";
import Grid from "./components/Grid";
import { useSocket } from "./hooks/useSocket";
import "./App.css";
import CoolDown from "./components/CoolDown";
import Overlay from "./components/Overlay";
import Leaderboard from "./components/Leaderboard";
import Heading from "./components/Headin";

function App() {
  const [grid, setGrid] = useState([]);
  const [cooldown, setCooldown] = useState(false);

  const { claimCell, joinGame, leaderboard, isJoined } = useSocket(setGrid);

  const handleCellClick = (index) => {
    if (!cooldown && isJoined) {
      claimCell(index);
      setCooldown(true);
      setTimeout(() => setCooldown(false), 1000);
    }
  };

  return (
    <div className="container">
      {!isJoined && <Overlay onJoin={joinGame} />}
      <Heading />
      <Grid grid={grid} onCellClick={handleCellClick} />
      <CoolDown cooldown={cooldown} />
      <Leaderboard leaderboard={leaderboard} />
    </div>
  );
}

export default App;
