const {Sequelize}=require("sequelize");
const database= new Sequelize("bboa4ciufplqsh7lnwqa","ubgwf9fokk9rbfuw","Di5XMHCWLgC7xaZFqDL5",{
    host:"bboa4ciufplqsh7lnwqa-mysql.services.clever-cloud.com",
   dialect:"mysql",
})


module.exports= database;