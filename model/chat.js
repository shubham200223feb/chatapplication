const{DataTypes}= require("sequelize");
const database= require("../utile/database");
const chat = database.define("chat",{
    id:{
        autoIncrement:true,
        type:DataTypes.INTEGER,
        allowNull:false,
        primaryKey:true,
    
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    },
    message:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    places:{
type:DataTypes.STRING,
defaultValue:"public",
    },
    role:{
type:DataTypes.STRING,
defaultValue:"public",
    }
});
module.exports=chat;