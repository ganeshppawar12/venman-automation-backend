import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const protect = async(req , res , next)=>{

    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){


        try{

            token = req.headers.authorization.split(" ")[1];
            const decode = jwt.verify(token , process.env.JWT_SECRET);

            // get user details
            req.user = await User.findById(decode.id).select("-password");

            if (!req.user) {
            return res.status(401).json({ message: "User not found" });
                }
           return next();
        }catch(err){
            console.error("Auth error:", err);
          return res.status(401).json({ message: "Not authorized, invalid token" });
        }
    }

    if (!token) {
    res.status(401).json({ message: "Not authorized, no token provided" });
  }

}

export default protect;