import React, { useEffect } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import MainLayout from './view/layout/MainLayout'
import Home from './view/pages/Home/Home'
import Register from './view/pages/Register/Register'
import Login from './view/pages/Login/Login'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { authAction } from './store/authSlice'
import Profile from './view/pages/Profile/Profile'

const App = () => {
    const server = useSelector((state)=>state.prod.link)
    const dispatch = useDispatch()
    useEffect(()=>{
      const fetch = async()=>{
        const res = await axios.get(`${server}/api/v1/user/cookie`,
          {withCredentials:true}
        )
        if(res.data.message === true){
          dispatch(authAction.login())
        }
      }
      fetch()
    },[server, dispatch])
    return (
      <Router>
        <ToastContainer/>
        <Routes>
          
          <Route path="/" element={<MainLayout/>}>
            <Route index element={<Home/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/profile' element={<Profile/>}/>
          </Route>

        </Routes>
      </Router>
    )
}

export default App