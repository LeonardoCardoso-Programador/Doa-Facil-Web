import React from "react";
import Image from "next/image";
import Link from "next/link";
import "./DoacoesListadas.css";

function DoacoesListadas() {
  const quantidade = 5;

  return (
    <div className="doacoes-section">
      {/* Esquerda: Lista de doações */}
      <div className="doacoes-wrapper">
        <h2 className="doacoes-titulo">Doações</h2>
        <div className="doacoes-barra" />

        <div className="doacoes-scroll">
          {Array.from({ length: quantidade }).map((_, idx) => (
            <div className="doacao-container" key={idx}>
              <Image
                className="doacao-img"
                src="/imagens/doacao.png"
                alt="Doação"
                width={100}
                height={100}
              />
              <div className="doacao-info">
                <h3 className="doacao-nome">Título da Doação</h3>
                <span className="doacao-disponibilidade">Disponível</span>
              </div>
            </div>
          ))}
        </div>

        <button className="btn-adicionar-doacao-img" type="button">
          <div className="btn-adicionar-img">
            <Image
              src="/imagens/ic_adicionar.png"
              alt="Adicionar doação"
              width={64}
              height={64}
            />
          </div>
        </button>
        <div className="texto-adicionar-doacao">Adicionar Doação</div>
      </div>

      {/* Direita: Slogan */}
      <div className="slogan-lateral">
        <h1 className="slogan-title">Transforme vidas com sua doação</h1>
        <p className="slogan-subtitle">
          Ajude aqueles que precisam, fazendo uma doação hoje.
        </p>
        <Link href="/fazer-doacao" className="slogan-button">
          Fazer uma doação
        </Link>
      </div>
    </div>
  );
}

export default DoacoesListadas;
