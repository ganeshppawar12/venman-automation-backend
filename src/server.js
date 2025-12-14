import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import Customer from "./routes/customerRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"


dotenv.config();

const app = express();

// middleware

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));

// user routes
app.use("/user/auth", authRoutes);

// Customer routes
app.use("/create", Customer)

// Orders routes
app.use("/orders" , orderRoutes);

app.get("/" , (req ,res)=>{
    res.send(`API Running`);
});

connectDB();

const PORT = process.env.PORT || 5000 ;
app.listen(PORT , ()=> console.log('server is running '));