import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Skills from "./Pages/Skills"
import Certificate from "./Pages/Certificate"
import Resume from "./Pages/Resume"
import Portfolio from "./Pages/Portfolio"
import Navbar from './Components/Navbar'
function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/skills' element={<Skills/>}/>
        <Route path='/resume' element={<Resume/>}/>
        <Route path='/certificate' element={<Certificate/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
      </Routes>
    </div>
  )
}

export default App