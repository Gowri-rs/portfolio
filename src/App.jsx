
import './App.css'
import Navbar from './components/Navbar'
import Profile from './components/Profile'
import { Route, Routes } from 'react-router-dom'
import Skills from './components/Skills'
import Contact from './components/Contact'
import AboutMe from './components/AboutMe'


function App() {
  

  return (
    <>
      <Navbar/>
      <Routes>
      <Route path='/' element={<AboutMe/>}/>
        <Route path='/skills' element={<Skills/>}/>
       <Route path='/contact' element={<Contact/>}/>
    </Routes>
      
    </>
  )
}

export default App
