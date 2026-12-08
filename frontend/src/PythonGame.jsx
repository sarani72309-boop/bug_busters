import { useState } from "react";

const challenges = [
  {
    level: "EASY",
    question: "Find the output",
    code: "a = 5\nb = 3\nprint(a + b)",
    answer: "8"
  },
  {
    level: "EASY",
    question: "Find the output",
    code: "x = 10\nprint(x * 2)",
    answer: "20"
  },
  {
    level: "MEDIUM",
    question: "Find the output",
    code: "name = 'Bug'\nprint(name + ' Busters')",
    answer: "Bug Busters"
  },
  {
    level: "MEDIUM",
    question: "Find the output",
    code: "numbers = [2, 4, 6]\nprint(len(numbers))",
    answer: "3"
  },
  {
    level: "HARD",
    question: "Find the output",
    code: "x = 5\nif x > 3:\n    print('Winner')\nelse:\n    print('Try again')",
    answer: "Winner"
  }
];

export default function PythonGame() {
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(0);
  const [message, setMessage] = useState("");
  const [finished, setFinished] = useState(false);

  const challenge = challenges[current];

  const checkAnswer = () => {
    if (answer.trim().toLowerCase() === challenge.answer.toLowerCase()) {
      setXp((old) => old + 10);
      setCoins((old) => old + 5);
      setMessage("Correct! +10 XP and +5 Coins 🎉");
    } else {
      setMessage("Wrong answer! Try again 🐞");
      return;
    }
  };

  const nextChallenge = () => {
    if (current === challenges.length - 1) {
      setFinished(true);
    } else {
      setCurrent((old) => old + 1);
    }
    setAnswer("");
    setMessage("");
  };

  const restart = () => {
    setCurrent(0);
    setAnswer("");
    setXp(0);
    setCoins(0);
    setMessage("");
    setFinished(false);
  };

  return (
    <div style={{
      background: "#15152b",
      color: "white",
      minHeight: "500px",
      padding: "25px",
      textAlign: "center"
    }}>
      <h1>🐍 PYTHON ARENA</h1>
      <h3>⭐ XP: {xp} | 🪙 Coins: {coins}</h3>

      {finished ? (
        <>
          <h2>🏆 ALL CHALLENGES COMPLETED!</h2>
          <h3>Your final XP: {xp}</h3>
          <button onClick={restart}>PLAY AGAIN</button>
        </>
      ) : (
        <>
          <h2>Challenge {current + 1} / {challenges.length}</h2>
          <h3>Difficulty: {challenge.level}</h3>
          <p>{challenge.question}</p>

          <pre style={{
            background: "#252545",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "left",
            display: "inline-block",
            minWidth: "250px"
          }}>
            {challenge.code}
          </pre>

          <div>
            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your output here"
              style={{ padding: "12px", width: "220px" }}
            />
          </div>

          <div style={{ marginTop: "15px" }}>
            <button onClick={checkAnswer}>CHECK ANSWER</button>

            {message.startsWith("Correct") && (
              <button
                onClick={nextChallenge}
                style={{ marginLeft: "10px" }}
              >
                NEXT CHALLENGE
              </button>
            )}
          </div>

          <h3>{message}</h3>
        </>
      )}
    </div>
  );
}