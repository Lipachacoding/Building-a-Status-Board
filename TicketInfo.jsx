import React from "react";

function TicketInfo({ result, image, count, children }) {

    const showDetails = () => {
        alert(`${children}: ${count} tickets`);
    };

    return (
       <div className={`ticket-card ${result}`}  onClick={showDetails}>
        <img src={image} alt={children} />
        <h2>{children}</h2>
        <p>{count} Tickets</p>
       </div>
    );
}

export default TicketInfo;