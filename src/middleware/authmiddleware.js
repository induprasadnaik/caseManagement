import jwt from 'jsonwebtoken';
import User from "../models/userModel.js";

export const authMiddleware = async(req,res,next)=>{
    try{
      const  header = req.headers.authorization;
    if(!header){
        return res.status(401).json({message:" Access denied. Token not provided"});
    }
    const token  = header.split(" ")[1];
const verifytoken = jwt.verify(token, process.env.SECRET);
console.log(verifytoken);
const user = await User.findById(verifytoken.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    console.log(user);
    
 req.loggedInUser  = user;  
 next();

}
catch(err){
res.status(401).json({message:"Unauthorized"});
}
}