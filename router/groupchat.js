const express=require("express");
const router=express.Router();
const path= require("path");
const jwt =  require("jsonwebtoken");
const User=require("../model/user");
const group=require("../model/group");
const groupMember=require("../model/groupmember");
const chat= require("../model/chat");
const { and } = require("sequelize");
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
router.get("/remove",isAUTH,async(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/remove.html"));
})
router.get("/isadmin/:name",isAUTH,async(req,res)=>{
try{
    const groupname=req.params.name;
    const group_id= await group.findOne({where:{name:groupname}});

    const data =await groupMember.findAll({where:{email:req.user.email ,groupId:group_id.id}})
    res.json(data);
}catch(error){
console.log("error while finding user is admin or not",error);
}
})
router.get("/creategroup",isAUTH,(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/group.html"));
});
router.get("/addperson",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/addperson.html"));
})
router.get("/adminacess",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/adminacess.html"))
})
router.get("/removedata/:name",isAUTH,async(req,res)=>{
    const  groupname= req.params.name;
    try{
        const group_id=await group.findOne({where:{name:groupname}});
    const data= await groupMember.findAll({where:{groupId:group_id.id}});
    res.json(data);

    }catch(error){
        console.log("erro while findeing group members of group",error);
    }

});
router.get(`/removefromlist/:email`,isAUTH,async(req,res)=>{
    const email=req.params.email;
    try{

        await groupMember.destroy({where:{email:email}});
        res.sendFile(path.join(__dirname,"../public/groupchat.html"));
    }catch(error){
        console.log("error while remove members from group",error);
    }
})
router.get("/makeadmin/:email/:groupid",isAUTH,async(req,res)=>{
    const{email,groupid}=req.params;
    try{
         await groupMember.update(
            { role: "admin" }, 
            { where: { email: email, groupId: groupid } }
        );
        await chat.update(
            { role: "admin" }, 
            { where: { email: email, groupId: groupid } }
        );
        res.sendFile(path.join(__dirname,"../public/groupchat.html"));

    }catch(error){
        console.log("error while chage the role of user",error);
    }
    
})
router.post("/addperson",isAUTH,async(req,res)=>{
    const groupname= await group.findOne({where:{email:req.user.email}});
    const {email}= req.body;
    try{
const group_id=await group.findOne({where:{name:groupname.name}});
const id_group= group_id.id;
const members=email.split(",");
for (const element of members) {
    await groupMember.create({
        email: element,
        role: "member",
        groupId: id_group
    });
}
res.sendFile(path.join(__dirname,"../public/groupchat.html"));

    }catch(error){
        console.log("error while addeing persion in in created group",error)
    }

})
router.post("/creategroup",isAUTH,async(req,res)=>{
    try{
        const{groupName,description,members}=req.body;
        const admin=req.user.email;
       const groupcreated= await group.create({email:admin ,name:groupName,description:description,userId:req.user.id});
        const email=members.split(",");
        for(let elememts of email){
            await groupMember.create({email:elememts,groupId:groupcreated.id ,role:"member"});
        }
        await groupMember.create({email:req.user.email,groupId:groupcreated.id,role:"admin"});


        res.redirect("/chatapplication");
    }catch(error){
        console.log("error while make the group",error);
    }
})
    router.get("/nameofgroup",isAUTH,async(req,res)=>{
        const data=await groupMember.findAll({
       attributes: ["groupId"],
       where:{email:req.user.email},
         include: [
    {
      model: group,   
      attributes: ["name"]  
    }
  ],

        })
res.json(data);
    });
    router.get("/group/:id",(req,res)=>{
        const{id}= req.params;
        console.log(id);
        
        res.sendFile(path.join(__dirname,"../public/groupchat.html"));
    })
router.post("/chat/sendgroup/:name",isAUTH,async(req,res)=>{
    const {message}=req.body;
    const email=req.user.email;
    const admin = await groupMember.findOne({where:{email:req.user.email}})
    
const groupname=req.params;
console.log(groupname)
    try{
        const groupid= await group.findOne({where:{name:groupname.name}})
        console.log(groupid.id)
        const newmassage =req.user.name+" : "+ message;
        let result;
        if(admin.role=="admin"){
           result = await chat.create({email:req.user.email,message:newmassage,groupId:groupid.id ,places:groupname.name,userId:req.user.id,role:"admin"});  
        }
        else{
            result = await chat.create({email:req.user.email,message:newmassage,groupId:groupid.id ,places:groupname.name,userId:req.user.id,role:"member"});
        }
       res.json(result);
        

    }catch(error){
        console.log("error from backend wrieing data in database",error);
    }
})
router.get("/groupchat/fetch/:name",async(req,res)=>{
    const groupname= req.params;
    try{
        const data  = await chat.findAll({where:{
            places:groupname.name
        }})
        
        res.json(data);
    }catch(error){
        console.log("error while feaching data  grtom database",error);
    }
})
module.exports=router;