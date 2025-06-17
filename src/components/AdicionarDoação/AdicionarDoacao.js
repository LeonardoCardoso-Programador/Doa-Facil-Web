"use client";

import React, { useState } from "react";
import "./AdicionarDoacao.css";
import Image from "next/image";
import dynamic from "next/dynamic";
import L from "leaflet";

// Importação dinâmica dos componentes do react-leaflet
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const useMapEvents = dynamic(
  () => import("react-leaflet").then((mod) => mod.useMapEvents),
  { ssr: false }
);

// Ícone personalizado
const markerIcon = new L.Icon({
  iconUrl: "/imagens/ic_adicionar_imagem.png",
  iconSize: [40, 40],
});

function LocationMarker({ onSelect }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onSelect(e.latlng);
    },
  });

  return position ? <Marker position={position} icon={markerIcon} /> : null;
}

export default function AdicionarDoacao() {
  const [localSelecionado, setLocalSelecionado] = useState(null);

  return (
    <section className="doacoes-section">
      <div className="doacoes-wrapper">
        <h2 className="doacoes-titulo">Adicionar Doação</h2>
        <form
          className="form-adicionar-doacao"
          onSubmit={(e) => {
            e.preventDefault();
            console.log("Local selecionado:", localSelecionado);
          }}
        >
          <label htmlFor="titulo">Título:</label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            placeholder="Digite o título"
            required
          />

          <label htmlFor="descricao">Descrição:</label>
          <textarea
            id="descricao"
            name="descricao"
            placeholder="Digite a descrição"
            rows={4}
            required
          />

          <label htmlFor="data">Data:</label>
          <input type="date" id="data" name="data" required />

          <label htmlFor="horario">Horário:</label>
          <input type="time" id="horario" name="horario" required />

          <button className="btn-adicionar-doacao" type="submit">
            Adicionar
          </button>
        </form>
      </div>

      <aside className="slogan-lateral">
        <Image
          src="/imagens/ic_adicionar_imagem.png"
          alt="Slogan visual"
          width={120}
          height={120}
          style={{ marginBottom: "1rem" }}
        />

        <div
          style={{ height: "300px", borderRadius: "12px", overflow: "hidden" }}
        >
          <MapContainer
            center={[-23.55052, -46.633308]} // São Paulo
            zoom={13}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationMarker
              onSelect={(latlng) => setLocalSelecionado(latlng)}
            />
          </MapContainer>
        </div>
      </aside>
    </section>
  );
}
