import {configureStore} from '@reduxjs/toolkit'
import prodSlice from './prodSlice'
import authSlice from './authSlice'


const store = configureStore({
    reducer:{
        prod: prodSlice,
        auth: authSlice
    }
})

export default store