import { useState } from 'react';
import Header from './components/Header';
import Inicio from './pages/Inicio';
import Nosotros from './pages/Nosotros';
import { Routes, Route } from 'react-router-dom';
import ProductoDetalle from './pages/ProductoDetalle';
import Footer from './components/Footer';


function App() {
   const [estaAutenticado, setEstaAutenticado] = useState(false);

  return (
    <>
      <Header/>
        <Routes> 
        <Route path='/' element={<Inicio/>}/> 
        <Route path='/nosotros' element={<Nosotros/>}/> 
        <Route path='/productos/:id' element={<ProductoDetalle/>}/>
      </Routes> 
      <Footer/>     
    </>
  )
}

export default App
