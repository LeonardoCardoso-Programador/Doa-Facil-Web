"use client";

import React from "react";
import DoacoesListadas from "@/components/DoacoesListadas/DoacoesListadas";
import NavBar from "@/components/NavBar/NavBar";
import Footer from "@/components/Footer/Footer";
import Slogan from "@/components/Slogan/Slogan";
import CardsGrid from "@/components/Card1/CardsGrid";

import "../perfil/perfil.css";
import AdicionarDoacao from "@/components/AdicionarDoação/AdicionarDoacao";
import CamposPerfil from "@/components/CamposPerfil/CamposPerfil";
import CardPerfil from "@/components/CardsPerfil/CardsPerfil";

export default function Adicionar() {
  return (
    <div className="page-wrapper">
      <NavBar />

      <main className="content">
        <div className="alinhamento-horizontal">
          <div className="container-alinhar">
            <CamposPerfil />
          </div>

          <CardPerfil />
        </div>
      </main>
      <footer className="footer">
        <Footer />
      </footer>
    </div>
  );
}
