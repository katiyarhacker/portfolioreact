import { useState } from 'react'
import { BrowserRouter,Route, Routes } from 'react-router-dom'

import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Skills from './components/Skills'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Navbar />
      <Home />
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
      <Routes>
        <Route path="/"  />
        <Route path="/about"  />
        <Route path="/projects"  />
        <Route path="/contact" />
      </Routes>
    </BrowserRouter>
  )
}

export default App
