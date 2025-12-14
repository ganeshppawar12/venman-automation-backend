import mongoose from "mongoose";


 const orderSchema = new mongoose.Schema(

    {
        vendor_id:{
            type : mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        customer_id:{
            type : mongoose.Schema.Types.ObjectId,
            ref: "Customer",
            required: true,
        },
        total_amount:{
            type: Number,
            required: true,
            default: 0,
        },
        status:{
            type: String,
            enum: ["pending", "processing", "completed", "cancelled"],
            default: "pending",
        },
        priority:{
           type: String,
           enum: ["low", "medium", "high"],
           default: "medium",
        },
        order_date:{
            type: Date,
            default: Date.now,
            
        },
        due_date:{
           type: Date,
           required: true,
            default: Date.now,
        },
    },
    {timestamps: true}
 );

 const Order = mongoose.model("Order" , orderSchema);
 export default Order;