const mongoose=require("mongoose")

module.exports=mongoose.model("Booking",{
    userId:String,
    showId:String,
    seats:Number
})
