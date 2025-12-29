import User from "../models/userModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const createUser = async(req,res)=>{ 
    try{
        const {username,password,role} = req.body; 
        if(!username || !password){
            return res.status(400).json({message:"Username and password are required"}); 
        }

        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(400).json({message:"Username already exists"});
        }
        // hash the password

        const hashedPassword = await bcrypt.hash(password,10);
        req.body.password = hashedPassword;
        const newuser = await User.create(req.body);
        res.status(201).json({message:"user created successfully"});
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
};

export const loginUser = async(req,res)=>{
    try{
    const {username,password} = req.body;
    if(!username || !password){
        return res.status(400).json({message:"Username and password are required"});
    }

    //find user
    const user = await User.findOne({username});
    if(!user){
        return res.status(400).json({message:"invalid username "})
    }
    //check password
    const matchedpassword = await bcrypt.compare(password,user.password);
    if (!matchedpassword) {
      return res.status(400).json({ message: "Invalid  password" });
    }
    //create jwt token
    const token = jwt.sign({id:user._id, username: user.username, role: user.role },process.env.SECRET, { expiresIn: process.env.EXPIRES_IN });
res.status(201).json({ message: "Login successful",
      token: token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      }});
}
    catch(err){
        res.status(500).json({message:err.message});
    }
}