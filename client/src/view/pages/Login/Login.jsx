import React, { useState } from 'react'
import './Login.scss'
import {useDispatch, useSelector} from 'react-redux'
import axios from 'axios'
import {toast} from 'react-toastify'
import {Link, useNavigate} from 'react-router-dom'
import {IMaskInput} from 'react-imask'
import { authAction } from '../../../store/authSlice'

const Login = () => {

    const [Inputs, setInputs] = useState({
      phone: '',
      password: '',
    });
    const server = useSelector((state)=>state.prod.link)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const change = (e) => {
      const {name, value} = e.target 
      setInputs({...Inputs, [name]:value})
    }

    const handlerLogin = async(e)=>{
      e.preventDefault()
      try {
        const res = await axios.post(`${server}/api/v1/user/login`,
          Inputs,
          {withCredentials: true}
        )
        if(res.data.message === true){
          dispatch(authAction.login())
        }
        navigate('/')
        console.log(res.data.message)
        toast.success(res.data.message)
        
      } catch (error) {
        console.log(error.response.data.error)
        toast.error(error.response.data.error)
      }
      
    }
    return (
      <div>
        <form onSubmit={handlerLogin}>
          <div>
            <label htmlFor='phone'>Телефон</label>
            <IMaskInput
              mask={'+{7}(000)-000-00-00'}
              name='phone'
              value={Inputs.phone}
              onAccept={(value)=>setInputs({...Inputs, phone:value})}
              required
            />
            {/* <input id='phone' type='text' name='phone' onChange={change} value={Inputs.phone} required/> */}
          </div>
          <div>
            <label htmlFor='password'>Пароль</label>
            <input id='password' type='text' name='password' onChange={change} value={Inputs.password} required/>
          </div>
          <button type='submit'>Войти</button>
        </form>
        <Link to='/register'>
          Зарегистроваться
        </Link>
      </div>
    )
}

export default Login