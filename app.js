const express= require("express");
const app= express();
const database= require("./utile/database");
const path = require("path");
const cors= require("cors");
app.use(cors({
    origin:"*"
}))
require("dotenv").config();
const cookie= require("cookie-parser");
app.use(cookie());
const user = require("./model/user");
const message=require("./model/chat");
const group= require("./model/group");
const groupMember=require("./model/groupmember");
user.hasMany(message);
message.belongsTo(user);
group.hasMany(message);
message.belongsTo(group);
group.hasMany(groupMember);
groupMember.belongsTo(group);
user.hasMany(group);
group.belongsTo(user);

const chat=require("./router/chat")
const grouprouter= require("./router/groupchat");
const signuplogin= require("./router/loginsignup");
    (async () => {
  try {
    await database.authenticate();
    console.log("✅ Database connected successfully.");
    await database.sync({ alter: true });
    console.log("✅ Database synced successfully.");
  } catch (error) {
    console.error("❌ Error syncing database:", error);
  }
})();

 app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(signuplogin);
app.use(chat);
app.use(grouprouter);

const port= 3000;
app.listen(port,()=>{
    console.log("server is listening in port 3000");
})
