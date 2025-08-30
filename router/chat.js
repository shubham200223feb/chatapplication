const express=require("express");
const router=express.Router();
const User= require("../model/user")
const Message= require("../model/chat");
const jwt= require("jsonwebtoken");

const isAUTH= async(req,res,next)=>{
    try{
    const token = req.cookies.token;
        if (!token) return res.status(401).json({ error: "No token" });
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findOne({where:{email:decoded.email}});
    if (!user) return res.status(404).json({ error: "User not found" });
    req.user = user;
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "Unauthorized" });
  }
};
router.post("/chat/send",isAUTH,async(req,res)=>{
try{
const{message}=req.body;
await Message.create({message:req.user.name+" :"+message,email:req.user.email,userId:req.user.id});
const name =req.user.name;
res.json({data:(req.user.name+message),name:name});
}catch(error){
console.log("error while enter data in database",error);
}
});

router.get("/chat/fetch", isAUTH, async (req, res) => {
  try {
     
    const data = await Message.findAll({
       attributes: ["message", "email", "userId"], // sirf required fields
      //  where: lastId ? { id: { [require("sequelize").Op.gt]: lastId } } : {},
      where:{places:"public"},
      order: [["createdAt", "ASC"]] // pura chat order me aaye
    });
    res.json(data);
  } catch (error) {
    console.log("error while fetching data from database", error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

module.exports=router;