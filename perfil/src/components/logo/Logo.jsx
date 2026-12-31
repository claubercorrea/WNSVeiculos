import './css/logo.css';
import maskGroup from "../logo/img/Maskgroup.png";
export default function Logo() {
    const logos = [{ logoImg: maskGroup, alt: "logo" }]

    return (
        <div className="containerLogo">
            {logos.map((itens) => (
                <img className='logoImagem' key={itens.logoImg} src={itens.logoImg} />

            ))}
        </div>
    )
}