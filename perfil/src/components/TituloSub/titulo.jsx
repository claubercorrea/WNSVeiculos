import '../TituloSub/css/titulo.css';

export default function Titulo() {
  return (
    <div className="container-titulo">
      <div className="containerTitulo">
        <h1 className="TituloPrincipal">WN</h1>
      </div>

      <div className="containerveiculos">
        <h1 className="TituloVeiculos">Veículos</h1>
      </div>

      <div className="containersub">
        <h4 className="SubPrincipal">
          Encontre o veículo ideal e fale com a gente agora mesmo.
        </h4>
      </div>
    </div>
  );
}
