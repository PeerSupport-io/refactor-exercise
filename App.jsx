import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [score, setScore] = useState("Love-All");
  const [darkMode, setDarkMode] = useState(false);

  function handleScore(score1, score2) {
    let y = "";
    let x = ["Love", "Fifteen", "Thirty", "Forty"];
    if (score1 === score2) {
      if (score1 < 3) {
        y = x[score2] + "-All";
      } else {
        y = "Deuce";
      }
    } else if (score1 >= 4 || score2 >= 4) {
      let minusResult = score1 - score2;
      if (minusResult === 1) {
        y = "Advantage server";
      } else if (minusResult === -1) {
        y = "Advantage receiver";
      } else if (minusResult >= 2) {
        y = "Win for server";
      } else {
        y = "Win for receiver";
      }
    } else {
      y = x[score1] + "-" + x[score2];
    }
    setScore(y);
  }

  async function refreshScore() {
    const response = await fetch("/api/score", { method: "GET" });
    response.json().then((data) => {
      handleScore(data.player1Score, data.player2Score);
    });
  }

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/score", { method: "GET" });
      const data = await response.json();
      handleScore(data.player1Score, data.player2Score);
    };

    fetchData();
  }, []);

  const toggleDark = () => setDarkMode((d) => !d);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header>
        <h1>Tennis Scoreboard</h1>
        <button onClick={toggleDark} className="toggle-mode">
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        <button onClick={refreshScore}>Refresh Score</button>
      </header>
      <section className="score-section">
        <div className="score">{score}</div>
      </section>
    </div>
  );
}

export default App;
