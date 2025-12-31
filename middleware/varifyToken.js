import jwt from "jsonwebtoken";
export const varifyToken = async (req,res,next)=>{
    let token = req.headers.authentication;
    try{
        if(!token){
            throw new Error();
        }else{
            jwt.verify(secretKey,"dhcgdjhc");
            next();
        }

    }catch(err){
        console.log("Authentication failed",err);
        return res.status(401).json({msg:"UnAutherized User,.",status:false});
    }
}