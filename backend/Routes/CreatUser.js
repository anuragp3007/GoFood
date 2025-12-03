const express = require('express')
const router = express.Router()
const User = require('../models/User')
const { body, validationResult } = require('express-validator');
const jwt =require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const JWT_SECRET='your_jwt_secret_key'; // Replace with your actual secret key
router.post("/creatuser",[
    body('email').isEmail(),
   
    body('password', 'Incorrect Password').isLength({ min: 5 })],
   
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const salt=await bcrypt.genSalt(10);
        let secpass=await bcrypt.hash(req.body.password,salt);
        try {
          
            await User.create({
                name: req.body.name,
                password: secpass,
                email: req.body.email,
                location: req.body.location
            });
            return res.json({ success: true });
        } catch (error) {
            console.log(error)
            return res.status(500).json({ success: false });
        }
    })
router.post("/loginuser", [
    body('email').isEmail(),

    body('password', 'Incorrect Password').isLength({ min: 5 })],

    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        let email = req.body.email;
        try {
            let userdata = await User.findOne({ email });
            if (!userdata) {
                return res.status(400).json({ errors: "Try logging with correct credentials" });
            }

           
            const passwordMatch = await bcrypt.compare(req.body.password, userdata.password);
            if (!passwordMatch) {
                return res.status(400).json({ errors: "Try logging with correct credentials" });
            }
            const data={
                user:{
                    id:userdata.id
                }
            }
            const authToken=jwt.sign(data,JWT_SECRET);
            return res.json({ success: true, authToken: authToken  });
        } catch (error) {
            console.log(error)
            return res.status(500).json({ success: false });
        }
    })
module.exports = router