import { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      alert("Please enter username and password!");
      return;
    }

    try {
      const endpoint = isRegister ? "register" : "login";

      const response = await fetch(
        `https://bug-busters-backend-xg35.onrender.com/api/users/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.message) {
        alert(result.message || "Something went wrong!");
        return;
      }

      if (result.message.includes("successful")) {
        alert(result.message);

        if (!isRegister) {
          onLogin(result.username, {
            xp: result.xp,
            coins: result.coins,
            level: result.level,
          });
        } else {
          setIsRegister(false);
          setPassword("");
        }
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert("Backend connection failed! Please check backend.");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#101020",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "white"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#22223d",
          padding: "35px",
          borderRadius: "15px",
          width: "300px",
          textAlign: "center"
        }}
      >
        <h1>🐞 BUG BUSTERS</h1>

        <h2>{isRegister ? "Create Account" : "Welcome Back!"}</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: "12px", width: "90%", margin: "10px 0" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "12px", width: "90%", margin: "10px 0" }}
        />

        <button type="submit" style={{ padding: "12px 25px", margin: "10px" }}>
          {isRegister ? "REGISTER" : "LOGIN"}
        </button>

        <p>
          {isRegister ? "Already have an account?" : "New player?"}
        </p>

        <button
          type="button"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? "LOGIN HERE" : "CREATE ACCOUNT"}
        </button>
      </form>
    </div>
  );
}