// src/components/Footer/Footer.js
"use client"; // se você usar hooks ou interatividade, caso contrário pode remover

import Link from "next/link";
import React from "react";
import "./Footer.css"; // mantenha o CSS

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Institucional</h3>
          <ul className="footer-list">
            <li>
              <Link href="/sobre">Sobre o Doa Fácil</Link>
            </li>
            <li>
              <Link href="/termos">Termos de Uso</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contato</h3>
          <p>
            E-mail:{" "}
            <a href="mailto:suporte@doafacil.com">suporte@doafacil.com</a>
          </p>
          <p>
            Telefone: <a href="tel:+550000000000">(00) 0000-0000</a>
          </p>
        </div>

        <div className="footer-section">
          <h3>Localização</h3>
          <p>Rua Exemplo, 123</p>
          <p>Bairro Solidariedade, Cidade XYZ – País</p>
          <p className="footer-copy">
            © 2025 Doa Fácil. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
