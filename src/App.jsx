import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home/Home'
import Menu from './Menu/Menu'
import About from './About us/About'
import Events from './Events/Events'
import Log from './log in/log'
import Card from './Carzina/Card'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/menu' element={<Menu />} />
      <Route path='/about' element={<About/>}/>
      <Route path='/events' element={<Events/>}/>
      <Route path='/log' element={<Log/>}/>
      <Route path='/card' element={<Card/>}/>
    </Routes>
  )
}

export default App