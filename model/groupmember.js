const { DataTypes } = require("sequelize");
const database = require("../utile/database");

const GroupMember = database.define("groupMember", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
    },
    email: {   
        type: DataTypes.STRING,
    },
    role:{
        type:DataTypes.STRING,
    
    }

});

module.exports = GroupMember;
