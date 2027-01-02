import Perfil from './components/Box/Perfil';
import Logo from './components/logo/Logo';
import Titulo from './components/TituloSub/titulo';
import Footer from './components/footer/Footer';
import './App.css'

import Destaque from './components/Letreiro/ler';
function App() {


  return (
    <>

      <Logo />
      <Titulo />
       <Destaque />


      <Perfil />
      <Footer />


    </>


  )
}
document.querySelectorAll('body *').forEach(el => {
  const r = el.getBoundingClientRect();
  if (r.right > document.documentElement.clientWidth + 1 || r.left < -1) {
    el.style.outline = '2px solid red';
    console.log(el.className, Math.round(r.width), el);
  }
}); 
export default App
