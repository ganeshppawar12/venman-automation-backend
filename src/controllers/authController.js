import User from "../models/User.js";
import jwt from 'jsonwebtoken';

// generate JWT Token

const generateTokan = (id , role)=>{
    return jwt.sign({id , role},process.env.JWT_SECRET,{
        expiresIn : "7d",
    });
};

// register user

export const registerUser = async (req , res)=>{

    try{
        const {name, email , password , phone, role} = req.body;
    
        const existingUser = await User.findOne({email}).select("+password");
        if(existingUser) return res.status(400).json({message: "User already exists"});
    
        const user = await User.create({name , email , password , phone , role});
        const token = generateTokan(user._id, user.role);

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token,
        });
    }catch(err){
        res.status(500).json({message: err.message});
    }

};

// login user
export const loginUser = async (req, res) =>{

    try{
        const {email , password} = req.body;

        const user = await User.findOne({email}).select("+password");;
        if(!user) return res.status(404).json({message : "User not found"});

        const isMatch = await user.matchPassword(password);
        if(!isMatch)return res.status(401).json({message: "Invalid credentials"});

        const token = generateTokan(user._id , user.role);

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token,
    });
    }catch(err){
        res.status(500).json({message: err.message});
    }

};