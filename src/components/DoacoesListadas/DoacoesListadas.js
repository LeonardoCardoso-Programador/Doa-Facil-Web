// DoacoesListadas.jsx
import React from "react";
import Image from "next/image";
import "./DoacoesListadas.css";
import Link from "next/link";


const DOACOES = Array.from({ length: 5 }).map((_, i) => ({
  id: i,
  title: `Doação ${i + 1}`,
  available: true,
  image: "/imagens/doacao.png",
}));

export default function DoacoesListadas() {
  return (
    <section className="doacoes-section">
      {/* Left: List of Donations */}
      <div className="doacoes-wrapper">
        <h2 className="doacoes-titulo">Doações Disponíveis</h2>
        <div className="doacoes-barra" />
        <div className="doacoes-scroll">
          {DOACOES.map((item) => (
            <div className="doacao-container" key={item.id}>
              <Image
                className="doacao-img"
                src={item.image}
                alt={item.title}
                width={100}
                height={100}
              />
              <div className="doacao-info">
                <h3 className="doacao-nome">{item.title}</h3>
                <span
                  className={`doacao-disponibilidade ${
                    item.available ? "available" : "unavailable"
                  }`}
                >
                  {item.available ? "Disponível" : "Indisponível"}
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
          src="/imagens/imagemDoacao.png" // coloque sua imagem em public/imagens/slogan-topo.png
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
