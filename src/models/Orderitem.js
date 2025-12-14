import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    order_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    item_name: {
      type: String,
      required: true,
    },
    item_type:{
        type: String,
        enum :['New' , 'Alteration']
    },
    qty: {
      type: Number,
      required: true,
      default: 1, 
    },
    price: {
      type: Number,
      required: true,
      default: 0, 
    },
    subtotal: {
      type: Number,
      required: true,
      default: 0, 
    },
  },
  { timestamps: true }
);

const OrderItem = mongoose.model("OrderItem", orderItemSchema);
export default OrderItem;
