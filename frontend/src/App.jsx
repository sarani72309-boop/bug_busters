import { useState } from "react";
import "./App.css";
import Login from "./Login";
import PythonGame from "./PythonGame";
import Game2D from "./Game2D";
import Game3D from "./Game3D";

function App() {
  const [username, setUsername] = useState("");
  const [xp, setXp] = useState(0);
const [coins, setCoins] = useState(0);
const [level, setLevel] = useState(1);
  const [selectedGame, setSelectedGame] = useState("");

  if (!username) {
    return <Login onLogin={(name, userData) => {
  setUsername(name);
  setXp(userData.xp);
  setCoins(userData.coins);
  setLevel(userData.level);
}} />
  }

  if (selectedGame === "Python Arena") {
    return (
      <>
        <button onClick={() => setSelectedGame("")}>← BACK TO HOME</button>
        <PythonGame />
      </>
    );
  }

  if (selectedGame === "2D Adventure") {
    return (
      <>
        <button onClick={() => setSelectedGame("")}>← BACK TO HOME</button>
        <Game2D />
      </>
    );
  }

  if (selectedGame === "3D Adventure") {
    return (
      <>
        <button onClick={() => setSelectedGame("")}>← BACK TO HOME</button>
        <Game3D />
      </>
    );
  }

  const games = [
    { icon: "🎮", title: "2D Adventure", description: "Explore levels and fix hidden bugs." },
    { icon: "🌎", title: "3D Adventure", description: "Enter a 3D world of coding challenges." },
    { icon: "🐍", title: "Python Arena", description: "Find errors and debug Python programs." },
    { icon: "⚔️", title: "Multiplayer Battle", description: "Challenge your friends in coding battles." }
  ];

  return (
    <div className="app">
      <header className="navbar">
        <h2>🐞 BUG BUSTERS</h2>
        <span>WELCOME, {username.toUpperCase()}</span>
        <button onClick={() => setUsername("")}>LOGOUT</button>
      </header>

      <main className="hero">
        <p className="tag">WELCOME TO THE DEBUGGING WORLD</p>
        <h1>Think Like a Coder.<br />Play Like a Hero.</h1>
        <p className="description">
          Solve coding puzzles, defeat bugs and become a debugging champion!
        </p>

        <div className="stats">
  <div>⭐ XP <strong>{xp}</strong></div>
  <div>🪙 COINS <strong>{coins}</strong></div>
  <div>🏆 LEVEL <strong>{level}</strong></div>
</div>

        <h2 className="section-title">CHOOSE YOUR ADVENTURE</h2>

        <div className="games">
          {games.map((game) => (
            <div className="game-card" key={game.title}>
              <div className="game-icon">{game.icon}</div>
              <h3>{game.title}</h3>
              <p>{game.description}</p>
              <button
                onClick={() => {
                  if (game.title === "Multiplayer Battle") {
                    alert("Multiplayer mode coming soon!");
                  } else {
                    setSelectedGame(game.title);
                  }
                }}
              >
                PLAY NOW
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;