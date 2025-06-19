"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import "./AdicionarDoacao.css";

let markerIcon;

if (typeof window !== "undefined") {
  const L = require("leaflet");
  markerIcon = new L.Icon({
    iconUrl: "/imagens/ic_adicionar_imagem.png",
    iconSize: [40, 40],
  });
}

export default function AdicionarDoacao() {
  const [localSelecionado, setLocalSelecionado] = useState(null);
  const [preview, setPreview] = useState(null);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Local selecionado:", localSelecionado);
    // Aqui você pode adicionar o envio dos dados para um backend ou API
  }

  return (
    <section className="doacoes-section">
      <div className="doacoes-wrapper">
        <h2 className="doacoes-titulo">Adicionar Doação</h2>
        <form className="form-adicionar-doacao" onSubmit={handleSubmit}>
          <div className="form-left">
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
          </div>

          <aside className="slogan-lateral">
            <div className="image-uploader">
              {preview ? (
                <img src={preview} alt="Preview" className="preview" />
              ) : (
                <div className="upload-placeholder">
                  <Image
                    src="/imagens/ic_adicionar_imagem.png"
                    alt="Upload"
                    width={60}
                    height={60}
                    unoptimized // Evita erro em ambientes sem domínio configurado
                  />
                  <p>Clique para adicionar imagem</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="file-input"
                onChange={handleImageChange}
              />
            </div>
          </aside>
        </form>

    
      </div>
    </section>
  );
}
