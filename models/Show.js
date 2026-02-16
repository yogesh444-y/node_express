const mongoose=require("mongoose")

module.exports=mongoose.model("Show",{
    movieId:String,
    time:String,
    seats:Number
})
