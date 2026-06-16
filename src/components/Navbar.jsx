import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <>
        
        <nav>
            <h1>Quest Tracker</h1>
            <Link to='/' className='nav-links'><p>Dashboard</p></Link>
            <Link to='/quests' className='nav-links'><p>Quests</p></Link>
            <Link to='/profile' className='nav-links'><p>Profile</p></Link>
            <Link to='/achievements' className='nav-links'><p>Achievements</p></Link>
        </nav>
    </>
  )
}

export default Navbar