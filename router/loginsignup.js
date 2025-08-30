const user=require("../model/user");
const express=require("express");
const bcrypt= require("bcrypt");
const router= express.Router();
const jwt= require("jsonwebtoken");
const path = require("path");
router.get("/signup",(req,res)=>{
res.sendFile(path.join(__dirname,"../public/signup.html"));
});
router.get("/chatapplication",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/chat.html"));
})
router.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/login.html"));
})
router.get("/login",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/login.html"));
})
router.post("/login",async(req,res)=>{
    const {password,email}=req.body;
    const data=await user.findOne({where:{email:email}});
    if(!data){
        return res.redirect("/signup");
    } 
    else{
        const copmparepasswors=await bcrypt.compare(password,data.password);
        if(!copmparepasswors){
            return res.send(`
                <script>
                alert("your pasword is inccorct")
                window.location.href = "/login";
                </script>
                `)
        }
        else{
            const token=jwt.sign({email:email},process.env.JWT_SECRET);
            res.cookie("token",token)
            res.redirect("/chatapplication");
        }
    }
})
router.post("/signup",async(req,res)=>{
    const{name,email,password,phone}=req.body;
    const data=await user.findOne({where:{email:email}});
    if(data){
       return res.send(`
            <script>
        alert("User already exists!");
        window.location.href = "/login";
      </script>
       `)
    }
    else{
        const newpassword= await bcrypt.hash(password,10);
        await user.create({name:name,email:email,password:newpassword,phone:phone});
        const token= jwt.sign({email:email},process.env.JWT_SECRET);
        res.cookie("token",token);
        res.send(`
        <script>
        alert("User signup sucessfuly!");
        window.location.href = "/chatapplication";
      </script>`)
}});
module.exports=router;