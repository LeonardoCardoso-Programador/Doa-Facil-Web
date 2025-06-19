import "./CamposPerfil.css";

export default function CamposPerfil() {
  return (
    <div className=".campos-perfil-wrapper ">
      <div className="perfil-card">
        <p className="texto-adicionar-doacao">Meu Perfil</p>

        <img
          src="/imagens/ic_avatar.jpg"
          alt="Imagem do Perfil"
          className="imagem-redonda"
        />

        <div className="info-usuario">
          <label>
            Nome:
            <input type="text" value="João Silva" readOnly />
          </label>

          <label>
            Email
            <input type="text" value="joao.silva@email.com" readOnly />
          </label>

          <label>
            Telefone:
            <input type="text" value="(11) 91234-5678" readOnly />
          </label>

          <label>
            Cidade:
            <input type="text" value="São Paulo - SP" readOnly />
          </label>

          <button className="btn-editar">Editar Perfil</button>
        </div>
      </div>
    </div>
  );
}
