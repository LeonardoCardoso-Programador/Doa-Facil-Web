import "./CardsPerfil.css"; // Importando o CSS específico para o CardPerfil

function CardPerfil() {
  return (
    <div className="cards-grid-wrapper">
      <div className="cards-grid">
        <div className="card-perfil">
          <div className="content">
            <h3 className="titulo">Numero de doações realizadas</h3>
            <p className="doacoes">Número de doações: 15</p>

            <div className="barra-progresso">
              <div className="progresso" style={{ width: "60%" }}></div>
            </div>

            <p className="descricao">Outra descrição.</p>
          </div>
        </div>

        <div className="card-perfil">
          <div className="content">
            <p>Outra descrição.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardPerfil;
