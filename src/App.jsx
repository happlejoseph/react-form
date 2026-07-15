

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ReactForm from './ReactForm'


import React from 'react'

function App() {



  return (
    <BrowserRouter>
    <Routes>
        <Route path='form' element={<ReactForm/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App