import React from "react";
import Card1 from "./Card1";
import "./CardsGrid.css";

function CardsGrid() {
  // Cria um array de 4 itens e renderiza um <Card1 /> para cada
  return (
    <div className="cards-grid">
      {Array.from({ length: 4 }).map((_, idx) => (
        <Card1 key={idx} />
      ))}
    </div>
  );
}

export default CardsGrid;
