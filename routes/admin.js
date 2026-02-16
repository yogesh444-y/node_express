const router = require("express").Router()
const Movie = require("../models/Movie")
const Show = require("../models/Show")

// TEST ROUTE (check if admin routes working)
router.get("/test",(req,res)=>{
    res.send("Admin route working ✅")
})


// dashboard
router.get("/dashboard",(req,res)=>{
    res.render("dashboard")
})


// add movie page
router.get("/add-movie", async(req,res)=>{
    const movies = await Movie.find()
    res.render("movies",{movies})
})


// save movie
router.post("/add-movie", async(req,res)=>{
    await Movie.create(req.body)
    res.redirect("/admin/add-movie")
})


// add show page
router.get("/add-show", async(req,res)=>{
    const movies = await Movie.find()
    res.render("shows",{movies})
})


// save show
router.post("/add-show", async(req,res)=>{
    await Show.create(req.body)
    res.redirect("/admin/add-show")
})

module.exports = router
