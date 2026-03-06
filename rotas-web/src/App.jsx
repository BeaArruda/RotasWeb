import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Contatos from './pages/Contatos'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Menu from './components/menu'



function App() {

  return (
   <BrowserRouter>
   <Menu/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/sobre' element={<Sobre/>} />
      <Route path='/contatos' element={<Contatos/>} />
    </Routes>
   </BrowserRouter>
  )
}

export default App
