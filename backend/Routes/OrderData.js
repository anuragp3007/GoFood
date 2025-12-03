const express = require('express')
const router = express.Router()
const Order = require('../models/Orders')

// Handler used for both /orderdata and /orderData to avoid case-sensitivity issues
const handleOrder = async (req, res) => {
    const { order_data, email, order_date } = req.body;

    if (!email) {
        console.log('Missing email in order request:', req.body);
        return res.status(400).json({ success: false, error: 'Email is required' });
    }

    // Ensure data is an array
    const data = Array.isArray(order_data) ? order_data : (order_data ? [order_data] : []);

    // Insert order date as the first element
    data.splice(0, 0, { Order_date: order_date });

    try {
        const eId = await Order.findOne({ email: email });
        if (eId === null) {
            await Order.create({
                email: email,
                order_data: [data]
            });
            return res.status(200).json({ success: true });
        } else {
            await Order.findOneAndUpdate({ email: email }, { $push: { order_data: data } });
            return res.status(200).json({ success: true });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false });
    }
}
const handlemyOrder = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }
        const myData = await Order.findOne({ email: email });
        if (!myData) {
            return res.status(404).json({ error: 'No orders found for this email' });
        }
        res.json({ orderData: myData });
    } catch (error) {
        console.log('Error fetching orders:', error);
        return res.status(500).json({ success: false, error: 'Server error' });
    }
}

router.post('/myorderdata', handlemyOrder);
router.post('/myOrderData', handlemyOrder);
router.post('/orderdata', handleOrder);
router.post('/orderData', handleOrder);

module.exports = router;