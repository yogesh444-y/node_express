const express=require("express")
const session=require("express-session")
const bodyParser=require("body-parser")

const connectDB=require("./config/db")
connectDB()

const app=express()

app.set("view engine","ejs")
app.use(express.static("public"))
app.use(bodyParser.urlencoded({extended:true}))

app.use(session({
    secret:"secret",
    resave:false,
    saveUninitialized:false
}))

// ROUTES
const adminRoutes = require("./routes/admin")
app.use("/admin", adminRoutes)

app.use("/user",require("./routes/user"))

app.listen(3000,()=>console.log("Server running http://localhost:3000"))
