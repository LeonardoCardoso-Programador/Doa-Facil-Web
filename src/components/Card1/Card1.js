import './Card1.css'; // Importando o CSS específico para o Card1

function Card1() {
  return (
    <div className="card">
      <div className="content">
        <img src="/imagens/Avatar.png" alt="Avatar" />
        <h3>Nome do Colaborador</h3>
        <p>“Aqui vai uma frase de destaque ou um pequeno slogan.”</p>
      </div>
    </div>
    
  );
}

export default Card1;
