"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import "./DoacoesListadas.css";
import Link from "next/link";

export default function DoacoesListadas() {
  const [doacoes, setDoacoes] = useState([]);

  useEffect(() => {
    async function fetchDoacoes() {
      try {
        const res = await fetch("/api/doacoes", { method: "GET" });
        const data = await res.json();
        setDoacoes(data);
      } catch (err) {
        console.error("Erro ao buscar doações:", err);
      }
    }

    fetchDoacoes();
  }, []);

  return (
    <section className="doacoes-section">
      {/* Left: List of Donations */}
      <div className="doacoes-wrapper">
        <h2 className="doacoes-titulo">Doações Disponíveis</h2>
        <div className="doacoes-barra" />
        <div className="doacoes-scroll">
          {doacoes.map((item) => (
            <div className="doacao-container" key={item.id}>
              <Image
                className="doacao-img"
                src="/imagens/doacao.png"
                alt={item.titulo}
                width={100}
                height={100}
              />
              <div className="doacao-info">
                <h3 className="doacao-nome">{item.titulo}</h3>
                <span className="doacao-disponibilidade available">
                  Disponível
                </span>
              </div>
            </div>
          ))}
        </div>
        <button className="btn-adicionar-doacao" type="button">
          <Image
            src="/imagens/ic_adicionar.png"
            alt="Adicionar doação"
            width={48}
            height={48}
          />
        </button>
        <p className="texto-adicionar-doacao">Adicionar Doação</p>
      </div>

      {/* Right: Slogan */}
      <aside className="slogan-lateral">
        <Image
          src="/imagens/imagemDoacao.png"
          alt="Slogan visual"
          width={120}
          height={120}
          style={{ marginBottom: "1rem" }}
        />
        <h1 className="slogan-title">Transforme vidas com sua doação</h1>
        <p className="slogan-subtitle">
          Doa Fácil é uma plataforma online que facilita a realização de doações
          para instituições sociais, ONGs e projetos beneficentes{" "}
        </p>
        <Link href="/adicionar" className="slogan-button">
          Faça sua Parte
        </Link>
      </aside>
    </section>
  );
}
