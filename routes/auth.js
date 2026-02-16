const router=require("express").Router()
const User=require("../models/User")
const bcrypt=require("bcryptjs")

router.get("/",(req,res)=>res.redirect("/login"))

router.get("/login",(req,res)=>res.render("login"))

router.post("/login",async(req,res)=>{
    const user=await User.findOne({email:req.body.email})
    if(!user) return res.send("User not found")

    const match=await bcrypt.compare(req.body.password,user.password)
    if(!match) return res.send("Wrong password")

    req.session.user=user

    if(user.role==="admin")
        res.redirect("/admin/dashboard")
    else
        res.redirect("/user/dashboard")
})

router.get("/register",(req,res)=>res.render("register"))

router.post("/register",async(req,res)=>{
    const hash=await bcrypt.hash(req.body.password,10)
    await User.create({...req.body,password:hash})
    res.redirect("/login")
})

router.get("/logout",(req,res)=>{
    req.session.destroy()
    res.redirect("/login")
})

module.exports=router
