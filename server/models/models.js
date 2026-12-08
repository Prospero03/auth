const { DataTypes } = require("sequelize");
const database = require("../database/database");

const User = database.define('users', {
    id: {type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true},
    login: {type: DataTypes.STRING},
    password: {type:DataTypes.STRING},
    phone: {type: DataTypes.STRING},
    name: {type:DataTypes.STRING},
    role: {type: DataTypes.ENUM('user','admin'), defaultValue:'user'}
})

module.exports = {
    User
}