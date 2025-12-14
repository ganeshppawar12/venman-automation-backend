import mongoose from "mongoose";
import bcrypt from "bcryptjs";


const userSchema = new mongoose.Schema(

{
    name:{
        type : String,
        required : [true , "Please enter you name"],
    },
    email:{
        type : String,
        required: [true , "Please enter your email"],
        unique: true,
        lowercase : true,
    },
    password:{
        type: String,
        required:[true , "Please enter a password"],
        minlength:6,
    },
    phone:{
        type: String,
        required :[true, "Please enter your number"],
        minlength: 10,
        maxlength:10,
    },
    role:{
        type :String,
        required : [true, "Please select the role"],
        enum: ["admin" , "vendor"],
        default:"vendor",
    },
    
},
{timestamp: true}

);

userSchema.pre("save" , async function (next) {
    if(!this.isModified("password"))return next();

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password , salt);
    next();

});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword , this.password);  
};

const User = mongoose.model("User" , userSchema);
export default User;