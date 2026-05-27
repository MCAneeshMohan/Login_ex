import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Welcome from './components/Welcome'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' Component={Login}></Route>
        <Route path='/welcome' Component={Welcome}></Route>
      </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
