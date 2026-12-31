import "../css/perfil.css";
import Data from "../data/data";
import ItemPerfil from "../Box/perfe";

export default function Perfil() {
  const opcoes = Data();

  return (
    <nav className="d-sm-inline-flex linkcontainer">
      <div className="containerPerfil">
        <ul className="containerLista">
          {opcoes.map((item) => (
            <ItemPerfil
              key={item.id}
              href={item.href}
              icone={item.icone}
              nome={item.nome}
              sub={item.sub}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}
