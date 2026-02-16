const router=require("express").Router()
const Movie=require("../models/Movie")
const Show=require("../models/Show")
const Booking=require("../models/Booking")

router.get("/dashboard",(req,res)=>res.render("dashboard"))

router.get("/movies",async(req,res)=>{
    const movies=await Movie.find()
    res.render("movies",{movies})
})

router.get("/book/:id",async(req,res)=>{
    const shows=await Show.find({movieId:req.params.id})
    res.render("shows",{shows})
})

router.post("/book",async(req,res)=>{
    await Booking.create({
        userId:req.session.user._id,
        showId:req.body.showId,
        seats:req.body.seats
    })

    const show=await Show.findById(req.body.showId)
    show.seats -= req.body.seats
    await show.save()

    res.send("Booked Successfully")
})

module.exports=router
