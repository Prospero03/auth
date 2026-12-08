import React, { useState } from 'react'
import './Register.scss'
import {useSelector} from 'react-redux'
import axios from 'axios'
import {toast} from 'react-toastify'
import {Link, useNavigate} from 'react-router-dom'
import {IMaskInput} from 'react-imask'

const Register = () => {
    const [Inputs, setInputs] = useState({
      phone: '',
      password: '',
    });
    const server = useSelector((state)=>state.prod.link)
    const navigate = useNavigate()
    const change = (e) => {
      const {name, value} = e.target 
      setInputs({...Inputs, [name]:value})
    }

    const handlerRegister = async(e)=>{
      e.preventDefault()
      try {
        const res = await axios.post(`${server}/api/v1/user/register`,
          Inputs,
          {withCredentials: true}
        )
        navigate('/login')
        console.log(res.data.message)
        toast.success(res.data.message)
        
      } catch (error) {
        console.log(error.response.data.error)
        toast.error(error.response.data.error)
      }
      
    }
    return (
      <div>
        <form onSubmit={handlerRegister}>
          <div>
            <label htmlFor='phone'>Телефон</label>
            <IMaskInput
              mask={'+{7}(000)-000-00-00'}
              name='phone' 
              value={Inputs.phone} 
              onAccept={(value) => setInputs({...Inputs, phone:value})}
              required
            />
          </div>
          <div>
            <label htmlFor='password'>Пароль</label>
            <input id='password' type='text' name='password' onChange={change} value={Inputs.password} required/>
          </div>
          <button type='submit'>Зарегистрировать пользователя</button>
        </form>
        <Link to='/login'>
          Войти
        </Link>
      </div>
    )
}

export default Register