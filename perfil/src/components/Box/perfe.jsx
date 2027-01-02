export default function ItemPerfil({ href, icone, nome, sub }) {
  return (
    <li className="lista meu-container">
      <a href={href} target="_blank" className="linkPerfil" >
        <div className="icones">
          <i className={icone}></i>
        </div>

        <div className="textos">
          <h3>{nome}</h3>
          <p>{sub}</p>
        </div>

        <i className="bi bi-arrow-right"></i>
      </a>
    </li>
  );
}
