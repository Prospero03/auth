import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import MainLayout from './view/layout/MainLayout'
import Home from './view/pages/Home/Home'
import Register from './view/pages/Register/Register'
import Login from './view/pages/Login/Login'

const App = () => {
  return (
    <Router>
      <ToastContainer/>
      <Routes>
        
        <Route path="/" element={<MainLayout/>}>
          <Route index element={<Home/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/login' element={<Login/>}/>
        </Route>

      </Routes>
    </Router>
  )
}

export default App