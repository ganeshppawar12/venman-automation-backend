import express from "express";
import protect from "../middleware/authMiddleware.js";
import {getOrdersByVendor, getVendorOrderStats} from "../controllers/orderController.js";

const router = express.Router();


// router.post("/create", protect , createOrder);
router.get('/venorders',protect, getOrdersByVendor);
router.get('/vendorDetails' , protect , getVendorOrderStats);

export default router;