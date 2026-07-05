const Order = require("../models/Order");
const Cart = require("../models/Cart");

const placeOrder = async (req, res) => {

    try {

        const cart = await Cart.findOne({
            user: req.user._id
        }).populate("items.product");

        if (!cart || cart.items.length === 0) {

            return res.status(400).json({
                message: "Cart is empty"
            });

        }

        let total = 0;

        cart.items.forEach(item => {

            total += item.product.price * item.quantity;

        });

        const order = await Order.create({

            user: req.user._id,

            items: cart.items,

            totalPrice: total

        });

        cart.items = [];

        await cart.save();

        res.status(201).json(order);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    placeOrder
};