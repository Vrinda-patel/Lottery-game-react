import TicketNum from "./ticketNum";

export default function Ticket({ ticket }) {
  return (
    <div className="ticket">
      {ticket.map((num, index) => (
        <span key={index}>{num}</span>
      ))}
    </div>
  );
}