"use client";

import DoacoesListadas from "@/components/DoacoesListadas/DoacoesListadas";
import NavBar from "../components/NavBar/NavBar";
import Footer from "@/components/Footer/Footer";
import Slogan from "@/components/Slogan/Slogan";

import "./globals.css";

export default function App() {
  return (
    <div className="page-wrapper">
      <NavBar />

      <main className="content">
        <div className="container-alinhar">
          <DoacoesListadas />
        </div>
      </main>

      <footer className="footer">
        <Footer />
      </footer>
    </div>
  );
}
