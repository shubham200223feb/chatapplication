const {DataTypes}= require("sequelize");
const database= require("../utile/database");
const user =database.define("user",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        allowNull:true,
        primaryKey:true,
    },
    name:{
type:DataTypes.STRING,
    },
    password:{
type:DataTypes.STRING,
allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:false,
    }
})
module.exports=user;

