import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Quests from './pages/Quests'
import Profile from './pages/Profile'
import Achievements from './pages/Achievements'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Dashboard/>}/>
        <Route path='/quests' element={<Quests/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/achievements' element={<Achievements/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App