import React from "react";
import Card1 from "./Card1";
import "./CardsGrid.css";

function CardsGrid() {
  return (
    <div className="cards-grid-wrapper">
      <h1 className="cards-title">Relato dos nossos colaboradores</h1>
      <div className="cards-grid">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Card1 key={idx} />
        ))}
      </div>
    </div>
  );
}

export default CardsGrid;
