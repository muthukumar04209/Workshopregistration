import React from "react";

function SummaryCards({ totalParticipants, uniqueWorkshops }) {
  return (
    <div className="summary-wrapper">
      <div className="card summary-card">
        <h3>Total Participants</h3>
        <p>{totalParticipants}</p>
      </div>

      <div className="card summary-card secondary">
        <h3>Workshops Covered</h3>
        <p>{uniqueWorkshops}</p>
      </div>
    </div>
  );
}

export default SummaryCards;