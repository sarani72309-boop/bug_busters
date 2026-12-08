import { useState, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function GameWorld({ onCollect }) {
  const player = useRef();
  const bug = useRef();
  const [keys, setKeys] = useState({});
  const [bugPosition, setBugPosition] = useState([3, 0.5, 3]);

  useEffect(() => {
    const down = (e) =>
      setKeys((old) => ({ ...old, [e.key.toLowerCase()]: true }));
    const up = (e) =>
      setKeys((old) => ({ ...old, [e.key.toLowerCase()]: false }));

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame(() => {
    if (!player.current) return;

    const speed = 0.07;

    if (keys.w) player.current.position.z -= speed;
    if (keys.s) player.current.position.z += speed;
    if (keys.a) player.current.position.x -= speed;
    if (keys.d) player.current.position.x += speed;

    player.current.position.x = Math.max(-8, Math.min(8, player.current.position.x));
    player.current.position.z = Math.max(-8, Math.min(8, player.current.position.z));

    if (bug.current) {
      const distance = player.current.position.distanceTo(bug.current.position);

      if (distance < 1.5) {
  onCollect();

  if (bug.current) {
    bug.current.position.set(
      Math.random() * 12 - 6,
      0.5,
      Math.random() * 12 - 6
    );
  }
}
    }
  });

  return (
    <>
      <mesh ref={player} position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>

      <mesh ref={bug} position={bugPosition}>
        <sphereGeometry args={[0.4, 24, 24]} />
        <meshStandardMaterial color="red" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#444444" />
      </mesh>

      <gridHelper args={[20, 20]} />
      <ambientLight intensity={1} />
      <directionalLight position={[5, 8, 5]} intensity={2} />
      <OrbitControls />
    </>
  );
}

export default function Game3D() {
  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const collectBug = () => {
    setXp((old) => old + 10);
    setCoins((old) => old + 5);
  };

  const level = Math.floor(xp / 50) + 1;

  const restartGame = () => {
    setXp(0);
    setCoins(0);
    setGameStarted(false);
  };

  return (
    <div style={{
      width: "100%",
      minHeight: "550px",
      background: "#111",
      padding: "15px",
      boxSizing: "border-box"
    }}>
      <h2 style={{ color: "white", textAlign: "center" }}>
        🐞 3D BUG HUNT
      </h2>

      <h3 style={{ color: "gold", textAlign: "center" }}>
        ⭐ XP: {xp} | 🪙 Coins: {coins} | 🏆 Level: {level}
      </h3>

      {!gameStarted ? (
        <div style={{ textAlign: "center", padding: "30px" }}>
          <h3 style={{ color: "white" }}>Ready to hunt bugs?</h3>
          <button
            onClick={() => setGameStarted(true)}
            style={{ padding: "12px 25px", cursor: "pointer" }}
          >
            START GAME
          </button>
        </div>
      ) : (
        <>
          <p style={{ color: "white", textAlign: "center" }}>
            Move: W A S D | Collect the red bug!
          </p>

          <Canvas camera={{ position: [8, 8, 8], fov: 50 }}>
            <GameWorld onCollect={collectBug} />
          </Canvas>

          <div style={{ textAlign: "center", marginTop: "15px" }}>
            <button onClick={restartGame} style={{ padding: "12px 25px" }}>
              RESTART GAME
            </button>
          </div>
        </>
      )}
    </div>
  );
}