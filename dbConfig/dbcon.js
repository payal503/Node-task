import mongoose from "mongoose";

// mongoose.connect("mongodb+srv://vishwakarmapayal51_db_user:0h48rbAvSOG1rYCK@cluster0.c15zmtx.mongodb.net/").then()

export const conn = async ()=>{
    try{
        const res = mongoose.connect("mongodb+srv://vishwakarmapayal51_db_user:payal503@cluster0.iacw5lg.mongodb.net/UserInfo?appName=Cluster0");
        console.log("Mongo connected");

    }catch(err){
        console.log("Mongo Connection failed.,.",err)
    }
}