import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Inicio from './paginas/Inicio'



function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/Inicio" element={<Inicio />} />
        </Routes>
      </div>
    </Router>
  )
}
    

  

export default App
