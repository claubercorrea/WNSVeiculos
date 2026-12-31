import '../TituloSub/css/titulo.css'

export default function Titulo(){
const titulo =[
    {id:1, titulo:'WN Veículos'},
    {id:2, sub:'Encontre o veiculo ideal e  fale  com a gente agora  mesmo.'}
]

return(

    <>  
    {titulo.map((titulos)=>(
        
        <div className="container-titulo" key={titulos.id}>
            <div className='containerTitulo'><h1 className='TituloPrincipal'> {titulos.titulo} </h1></div>
             <div className='containersub'><h4 className='SubPrincipal'>{titulos.sub}</h4></div>

        </div>
        
        
    ))}

   
    </>

  
)

}