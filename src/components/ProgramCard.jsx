// Dylan Retana (ID: 467710)
// Simple card to display program info

import React from "react";

export default function ProgramCard({ program }) {
  return (
    <div className="card">
      <div className="card-title">{program.name}</div>
      <div className="card-sub">
        Dept: {program.department} | Term: {program.term}
      </div>
      <div className="card-sub">
        {program.startDate} → {program.endDate}
      </div>
      <div className="card-sub">
        Fees (Domestic): ${program.feesDomestic} | (International): $
        {program.feesInternational}
      </div>
      <p style={{ fontSize: "0.85rem", lineHeight: "1.3rem" }}>
        {program.description}
      </p>
    </div>
  );
}
