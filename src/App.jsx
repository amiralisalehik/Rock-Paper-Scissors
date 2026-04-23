import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHandRock, faHandPaper, faHandScissors } from '@fortawesome/free-solid-svg-icons';

import { useState } from "react";

const choies = ["Rock", "Paper", "Scissors"];

const beats = {
  Rock: "Scissors",
  Scissors: "Paper",
  Paper: "Rock",
};

export default function App() {
  const [userChoies, setUserChoice] = useState(null);
  const [computerChoies, setComputerChoice] = useState(null);

  const [result, setResult] = useState("Rock Paper Scissor...");

  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const [isGameover, setIsGameOver] = useState(false);

  function whoIsWinner(user, bot) {
    if (user === bot) {
      return "Equal";
    } else {
      if (beats[user] === bot) {
        return "user";
      } else {
        return "bot";
      }
    }
  }

  function game() {
    if (!userChoies) {
      setResult("please enter a choies");
      return;
    } else {
      const index = Math.floor(Math.random() * choies.length);
      const computerChoies = choies[index];
      setComputerChoice(computerChoies);

      const winner = whoIsWinner(userChoies, computerChoies);
      if (winner === "Equal") {
        setResult("Draw");
      }
      if (winner === "user") {
        setUserScore((prev) => prev + 1);
        if (userScore ==2) {
          setResult("you won!!");
          setIsGameOver(true);
        } else {
          setResult("Aseem");
        }
      }
      if (winner === "bot") {
        setComputerScore((prev) => prev + 1);
        if (computerScore ==2) {
          setResult("You have lost!! ");
          setIsGameOver(true);
        } else {
          setResult("Damn it");
        }
      }
    }
  }

  function resetGame() {
    setUserChoice(null);
    setComputerChoice(null);
    setUserScore(0);
    setComputerScore(0);
    setResult("Rock Paper Scissor...");
    setIsGameOver(false);
  }

  return (
    <div className="app-wrapper">
      <div className="choices-container">
        <div
          className="choice-card rock" 
          onClick={() => {
            setUserChoice("Rock");
          }}
        >
       <FontAwesomeIcon icon={faHandRock} size="3x" />
          Rock
        </div>
        <div
        className="choice-card paper"
          onClick={() => {
            setUserChoice("Paper");
          }}
        >
          <FontAwesomeIcon icon={faHandPaper} size="3x" />
          Paper
        </div>
        <div
        className="choice-card scissors"
          onClick={() => {
            setUserChoice("Scissors");
          }}
        >
          <FontAwesomeIcon icon={faHandScissors} size="3x" />
          scissor
        </div>
      </div>
      <section className="scoreboard">
        <div className="player-card">
          <h2>You</h2>
         {userChoies && <div>
          {userChoies==="Rock" && <FontAwesomeIcon icon={faHandRock} size="4x" /> }
          {userChoies==="Paper" && <FontAwesomeIcon icon={faHandPaper} size="4x" /> }
          {userChoies==="Scissors" && <FontAwesomeIcon icon={faHandScissors} size="4x" /> }
          
         </div>}
          <p> {userScore}</p>
        </div>
        <div className="player-card">
          <h2 >Computer</h2>
          {computerChoies && <div>
          {computerChoies==="Rock" && <FontAwesomeIcon icon={faHandRock} size="4x" /> }
          {computerChoies==="Paper" && <FontAwesomeIcon icon={faHandPaper} size="4x" /> }
          {computerChoies==="Scissors" && <FontAwesomeIcon icon={faHandScissors} size="4x" /> }
          
         </div>}
          <p>{computerScore}</p>
        </div>
      </section>
      <div className="result-area">
        <p className="result-message">
         {result}
        </p>
        
      </div>
      <div className="button-group">
        {isGameover ? <></> : <button className=" btn btn-play" onClick={game}>Play</button>}
        <button className="btn btn-reset" onClick={resetGame}> Reset Game</button>
      </div>
    </div>
  );
}
