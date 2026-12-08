import React, { useEffect, useState } from 'react'
import './Profile.scss'
import { useSelector } from 'react-redux'
import axios from 'axios'

const Profile = () => {
    const [UserData, setUserData] = useState();
    const server = useSelector((state)=>state.prod.link)
    useEffect(()=>{
        const fetch = async()=>{
            try {
                const res = await axios.get(`${server}/api/v1/user/profile`,
                    {withCredentials:true}
                )
                console.log(res.data.data)
                setUserData(res.data.data)
            } catch (error) {
                console.log(error.response.data.error)
            }    
        }
        fetch()
        },[server])
    return (
        <div>
            {UserData?.phone}
        </div>
  )
}

export default Profile