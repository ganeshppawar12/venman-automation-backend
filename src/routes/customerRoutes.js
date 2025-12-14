import express from "express";
import { createCustomer ,createCustomerWithOrder,getCutomers } from "../controllers/customerController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post('/newCustomer',protect , createCustomer);
router.post('/createCustomerWithOrder' , createCustomerWithOrder);
router.get('/getcustomer',protect , getCutomers)


export default router;
