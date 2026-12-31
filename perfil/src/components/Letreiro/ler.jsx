import './letreiro.css';

const itens = [
  { id: 'compramos-e-vendemos', texto: 'Compramos e vendemos' },
  { id: 'seminovos-procedencia', texto: 'Seminovos de procedência' },
  { id: 'avaliacao-justa', texto: 'Avaliação justa' },
  { id: 'troca-facilitada', texto: 'Troca facilitada' },
];

export default function LetreiroDestaque() {
  return (
    <div className="letreiro-pro md:max-xl:flex" role="region" aria-label="Compramos e vendemos seminovos">
      <div className="letreiro-track">
        <div className="letreiro-grupo  ">
          {itens.map((item) => (
            <span className="letreiro-item" key={item.id}>
              {item.texto}
            </span>
          ))}
        </div>

        <div className="letreiro-grupo" aria-hidden="true">
          {itens.map((item) => (
            <span className="letreiro-item" key={`dup-${item.id}`}>
              {item.texto}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}