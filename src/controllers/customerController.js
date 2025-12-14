import Customer from "../models/Customer.js";
import User from "../models/User.js";
import OrderItem from "../models/Orderitem.js";
import Order from "../models/Orders.js"


export const createCustomer = async (req, res) => {
    try {
        const { name, phone, address } = req.body;
        const vendor_id = req.user._id;

        if (req.user.role !== "vendor") {
            return res.status(403).json({ message: "Only vendors can add customers" });
        }

        let customer = await Customer.findOne({ vendor_id, customer_name:name, phone, vendor_id });

        if (customer)return res.status(400).json({ message: "Customer already exists for this vendor" , customer_name:name , phone  });
       

            if (!customer){
                customer = await Customer.create({
                    vendor_id,
                    customer_name:name,
                    phone,
                    address,
                });
         }

        res.status(201).json({
            message: "Customer created successfully",
            customer,
        });
         
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const createCustomerWithOrder = async (req, res) => {
  try {
    const { name, phone, address, item_name, item_type, vendor_id } = req.body;

    const vendor = await User.findById(vendor_id).select("-password");
    if (!vendor) {
      return res.status(404).json({ message: "Please use the correct link" });
    }

    let customer = await Customer.findOne({
      vendor_id,
      customer_name: name,
      phone,
    });


    if (!customer) {
      customer = await Customer.create({
        vendor_id,
        customer_name: name,
        phone,
        address,
      });
    }

    // Create an order
    const newOrder = await Order.create({
      vendor_id,
      customer_id: customer._id,
    });

    // Create an order item
    const newOrderItem = await OrderItem.create({
      vendor_id,
      customer_id: customer._id,
      order_id: newOrder._id,
      item_name: item_name,
      item_type: item_type,
    });

    return res.status(201).json({
      message: customer ? "Existing Customer → Order Added" : "New Customer + Order Created",
      customer,
      order: newOrder,
      item: newOrderItem,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCutomers = async (req , res)=>{


  const vendor_id = req.user._id;

    return res.status(201).json({
     
      vendor_id
    });



}
