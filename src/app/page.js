"use client";

import DoacoesListadas from "@/components/DoacoesListadas/DoacoesListadas";
import NavBar from "@/components/NavBar/NavBar";
import Footer from "@/components/Footer/Footer";
import Slogan from "@/components/Slogan/Slogan";
import React from "react";
import Card1 from "@/components/Card1/Card1";
import CardsGrid from "@/components/Card1/CardsGrid";

import "./globals.css";

export default function Adicionar() {
  return (
    <div className="page-wrapper">
      <NavBar />

      <main className="content">
        <div className="container-alinhar">
          <DoacoesListadas />
        </div>
      </main>

      <div className="card-wrapper">
        <CardsGrid />
      </div>

      <footer className="footer">
        <Footer />
      </footer>
    </div>
  );
}
