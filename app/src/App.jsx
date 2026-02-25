import React, { useState } from "react";
import "./App.css";
import { joinLotteryBlockchain } from "./blockchainUtils";

function App() {
  const [participants, setParticipants] = useState([]);
  const [winner, setWinner] = useState(null);
  const [name, setName] = useState("");
  const [showBalance, setShowBalance] = useState(false);

  const ticketPrice = 100; // Вартість участі (грн)

  const joinLottery = () => {
    if (!name.trim()) return;

    setParticipants([...participants, name]);
    setName("");
    setWinner(null);

    joinLotteryBlockchain(); // Виклик функції для приєднання до лотереї (можна замінити на реальний виклик до контракту)
  };

  const pickWinner = () => {
    if (participants.length === 0) {
      alert("Немає учасників!");
      return;
    }

    //const randomIndex = Math.floor(Math.random() * participants.length);
    
    setWinner(participants[randomIndex]);


  };

  const totalBalance = participants.length * ticketPrice;

  return (
    <div className="container">
      <h1>🎰 Лотерея</h1>

      <div className="join-section">
        <input
          type="text"
          placeholder="Введіть ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={joinLottery}>Приєднатися</button>
      </div>

      <h2 className="h2"> Учасники:</h2>
      <ul className="participants-list">
        {participants.map((participant, index) => (
          <li key={index}>{participant}</li>
        ))}
      </ul>

      <button className="winner-btn" onClick={pickWinner}>
        Визначити переможця
      </button>

      <button
        className="balance-btn"
        onClick={() => setShowBalance(!showBalance)}
      >
        Показати загальний баланс
      </button>

      {showBalance && (
        <div className="balance">
          💰 Загальний баланс: <strong>{totalBalance} грн</strong>
        </div>
      )}

      {winner && (
        <div className="winner">
          🏆 Переможець: <strong>{winner}</strong>
        </div>
      )}
    </div>
  );
}

export default App;