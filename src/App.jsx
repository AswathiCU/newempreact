import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import Empform from './components/Empform'


function App() {
  

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/eform' element={<Empform/>}></Route>
      </Routes>
    </>
  )
}

export default App
