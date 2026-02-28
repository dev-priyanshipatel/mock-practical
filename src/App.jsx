import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddData from './pages/AddData'
import EditData from './pages/EditData'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route  path='/add-data' element={<AddData />}/>
          <Route  path='/edit-data/:id' element={<EditData />}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App