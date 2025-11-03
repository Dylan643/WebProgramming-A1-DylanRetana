// Dylan Retana (ID: 467710)
// ProgramsPage.jsx
// Lists all available programs

import React from "react";
import ProgramCard from "../components/ProgramCard";

export default function ProgramsPage({ programs }) {
  return (
    <div>
      <h2>Programs</h2>
      <p className="small-note">
        Non-users can view all programs. (From assignment description)
      </p>

      {programs.map((p) => (
        <ProgramCard key={p.id} program={p} />
      ))}
    </div>
  );
}
