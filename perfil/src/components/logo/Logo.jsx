import './css/logo.css';
import maskGroup from "../logo/img/Maskgroup.png";
export default function Logo() {
    const logos = [{ logoImg: maskGroup, alt: "logo" }]

    return (
        <div className="containerLogo">
            {logos.map((itens) => (
                <img className='w-16 logoImagem md:w-32 lg:w-48' key={itens.logoImg} src={itens.logoImg} />

            ))}
        </div>
    )
}