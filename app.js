import express from "express";
import { conn } from "./dbConfig/dbcon.js";
import UserRouter from "./routes/user.router.js"
const app = express();
conn();
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use("/public",express.static("public"))
app.use("/user",UserRouter)

app.listen(3000,()=>{
    console.log("Server created succesfully,.,.");
})