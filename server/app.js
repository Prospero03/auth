require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const database = require('./database/database')
const models =require('./models/models')
const apiRouter =require('./routers/apiRouter')

const PORT = process.env.PORT || 8000
const app = express()

app.use(express.json())
app.use(cors({
    origin:'http://localhost:3000',
    credentials: true
}))

app.use(cookieParser())
app.use('/api/v1', apiRouter)



const start = async()=>{
    await database.authenticate()
    await database.sync({alter:true})
    app.listen(PORT, ()=> console.log(`Сервер запущен ${PORT}`))
}

start()