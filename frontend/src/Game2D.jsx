import { useState } from "react";

const targets = [3, 5, 7];

export default function Game2D() {
  const [player, setPlayer] = useState(0);
  const [bug, setBug] = useState(4);
  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(0);
  const [level, setLevel] = useState(1);
  const [collected, setCollected] = useState(0);
  const [completed, setCompleted] = useState(false);

  const movePlayer = (direction) => {
    if (completed) return;

    const next = Math.max(0, Math.min(4, player + direction));
    setPlayer(next);

    if (next === bug) {
      const newCollected = collected + 1;

      setXp((value) => value + 10);
      setCoins((value) => value + 5);
      setCollected(newCollected);

      if (newCollected >= targets[level - 1]) {
        setCompleted(true);
      } else {
        let nextBug = Math.floor(Math.random() * 5);
        while (nextBug === next) {
          nextBug = Math.floor(Math.random() * 5);
        }
        setBug(nextBug);
      }
    }
  };

  const nextLevel = () => {
    if (level >= 3) {
      setLevel(1);
      setXp(0);
      setCoins(0);
    } else {
      setLevel((value) => value + 1);
    }

    setCollected(0);
    setPlayer(0);
    setBug(4);
    setCompleted(false);
  };

  return (
    <div style={{
      background: "#15152b",
      color: "white",
      minHeight: "500px",
      padding: "25px",
      textAlign: "center"
    }}>
      <h1>🎮 2D BUG ADVENTURE</h1>

      <h3>🏆 Level: {level}</h3>
      <h3>⭐ XP: {xp} | 🪙 Coins: {coins}</h3>

      <p>
        Bugs collected: {collected} / {targets[level - 1]}
      </p>

      {completed ? (
        <div>
          <h2>🎉 LEVEL {level} COMPLETED!</h2>
          {level < 3 ? (
            <button onClick={nextLevel}>NEXT LEVEL ➡</button>
          ) : (
            <button onClick={nextLevel}>FINISH & PLAY AGAIN</button>
          )}
        </div>
      ) : (
        <>
          <p>Move your hero and collect the bugs!</p>

          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            margin: "35px 0"
          }}>
            {[0, 1, 2, 3, 4].map((position) => (
              <div key={position} style={{
                width: "65px",
                height: "65px",
                background: "#30305a",
                border: "2px solid #7777aa",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px"
              }}>
                {player === position
                  ? "🦸"
                  : bug === position
                  ? "🐞"
                  : "⬜"}
              </div>
            ))}
          </div>

          <button onClick={() => movePlayer(-1)}>⬅ LEFT</button>

          <button
            onClick={() => movePlayer(1)}
            style={{ marginLeft: "15px" }}
          >
            RIGHT ➡
          </button>
        </>
      )}
    </div>
  );
}