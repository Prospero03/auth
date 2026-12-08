const { User } = require("../models/models")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

class userController{
    async register(req,res){
        const {phone, password} = req.body
        if(!phone || !password){
            return res.status(400).json({success:false, error: 'не все данные введены'})
        }

        const existingUser = await User.findOne({
            where: {phone}
        })
        if(existingUser){
            return res.status(400).json({success:false, error: 'пользователь уже существует'})
        }

        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = new User({ phone, password: hashPassword})
        await newUser.save()
        return res.status(200).json({success:true, message: 'вы успешно зарегистровались'})

    }
    async login(req,res){
        const {phone, password, role} = req.body
        if(!phone || !password){
            return res.status(400).json({success:false, error: 'не все данные введены'})
        }

        const existingUser = await User.findOne({
            where: {phone}
        })
        if(!existingUser){
            return res.status(400).json({success:false, error: 'неверный номер'})
        }

        const comparePassword = await bcrypt.compare(password, existingUser.password)
        if(!comparePassword){
            return res.status(400).json({success:false, error: 'неверный пароль'})
        }

        const token = jwt.sign(
            {id: existingUser.id},
            process.env.JWT_SECRET,
            {expiresIn: "30d"}
        )
        
        res.cookie('ApiToken', token,{
            httpOnly: true,
            sameSite: 'None',
            secure: true,
            maxAge: 30 * 24 * 60 * 60 * 1000,
        })

        return res.status(200).json({success:true, message: 'вы успешно авторизовались', role: existingUser.role})
    }
    async cookie(req,res){
        const token = req.cookies.ApiToken
        if(!token){
            return res.status(200).json({success:true, message: false})
        }
        return res.status(200).json({success:true, message: true})
    }
    async profile(req,res){
        const {user}= req
        return res.status(200).json({success:true, data: {
            phone: user.phone
        }})
    }
}

module.exports = new userController()