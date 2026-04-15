import { useState } from "react";
import { getTicket, sum } from "./helper";
import Ticket from "./ticket";
import "./Lottery.css"

export default function Lottery({ n = 3, winningSum = 15 }) {
  let [ticket, setTicket] = useState(getTicket(n));
  let isWinning = sum(ticket) === winningSum;

  let buyTicket = () => {
    setTicket(getTicket(n));
  };

  return (
    <div className="lottery-container">
      <h1>Lottery Ticket</h1>
      <Ticket ticket={ticket} />
      <button onClick={buyTicket}>Buy New Ticket</button>
      {isWinning && <h2>🎉 Congratulations! You won</h2>}
    </div>
  );
}
