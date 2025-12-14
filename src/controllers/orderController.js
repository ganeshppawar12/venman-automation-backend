
import mongoose from "mongoose";
import User from "../models/User.js";
import Orders from "../models/Orders.js";

export const getOrdersByVendor = async (req, res) => {
  try {
    const vendorId = req.user._id;

    const vendorExists = await User.exists({
      _id: vendorId,
      role: "vendor"
    });

    if (!vendorExists) {
      return res.status(404).json({
        message: "Vendor not found"
      });
    }

    const orders = await Orders.aggregate([
      {
        $match: {
          vendor_id: new mongoose.Types.ObjectId(vendorId)
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "vendor_id",
          foreignField: "_id",
          as: "vendor"
        }
      },
      {
        $lookup: {
          from: "customers",
          localField: "customer_id",
          foreignField: "_id",
          as: "customer"
        }
      },
      { $unwind: "$vendor" },
      { $unwind: "$customer" },
      {
        $project: {
          "vendor.password": 0,
          "vendor.__v": 0,
          "customer.__v": 0,
          "__v": 0
        }
      },
      {
        $sort: { createdAt: -1 }
      }
    ]);

    if (!orders.length) {
      return res.status(200).json({
        message: "No orders found",
        data: []
      });
    }

    
    return res.status(200).json({
      message: "Orders fetched successfully",
      count: orders.length,
      data: orders
    });

  } catch (error) {
    console.error("getOrdersByVendor error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};


export const getVendorOrderStats = async (req, res) => {
  try {
    const vendorId = req.user._id;

    const stats = await Orders.aggregate([
      {
        $match: {
          vendor_id: new mongoose.Types.ObjectId(vendorId)
        }
      },
      {
        $group: {
          _id: vendorId,
          totalOrders: { $sum: 1 },
          inProgressOrders: {
            $sum: {
              $cond: [
                { $in: ["$status", ["pending", "processing"]] },
                1,
                0
              ]
            }
          },
          completedOrders: {
            $sum: {
              $cond: [
                { $eq: ["$status", "completed"] },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    return res.status(200).json({
      message: "Order statistics fetched successfully",
      data: stats[0] || {
        totalOrders: 0,
        inProgressOrders: 0,
        completedOrders: 0
      }
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error"
    });
  }
};  





