import '../footer/footer.css'
export default function Footer() {
    const rodape = [
        { id: 0, local          :'Estamos em Vila Velha,ES' },
        { id: 1, diasSemana     :'Seg–Sex: ', semana: '08:30 às 18:30' },
        { id: 2, final          :'Sáb: ', finalDeSemana: '09:00 às 13:00' },
        { id: 3, localizacao    :' VILA VELHA,ES-BR' },





    ];

    return (
        <footer className='footerprincipal'>

            
            <ul className="footer-ul">
                {rodape.map((item) => (
                    <div className='containerListaFooter' key={item.id}>
                        <li className='localizacoes'>
                            {item.local}

                        </li>
                        <li className='semana'>
                            <p ><span>{item.diasSemana}</span>{item.semana}</p>


                        </li>
                            <li className='semana'>
                            <p ><span>{item.final}</span>{item.finalDeSemana}</p>


                        </li>
                           <p className='cidade global-roda'>{item.localizacao}</p>
                    </div>
                    
                ))}
            </ul>

            
        </footer>
    );
}