const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/User');

const signup = async (req, res) => {
    try {

        const { name, email, password } = req.body;
        const user = await UserModel.findOne({ email });
        if (user) {
            return res.status(400).json({ error: "User already exists", success: false });
        }

        const newUser = new UserModel({ name, email, password });
        newUser.password = await bcrypt.hash(password, 10);
        await newUser.save();
        res.status(201).json({ message: "User registered successfully", success: true });

    } catch (error) {
        
        res.status(500).json({ error: "Internal server error", success: false });
    }
};

const login = async (req, res) => {
    try {
        const { email, password }  = req.body;
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "Invalid email or password", success: false });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            res.status(403).json({ error: "Incorrect password", success: false });
        }

        const jwtToken = jwt.sign(
            { email: user.email, _id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        )

        res.status(200)
            .json({
                message: "Login success",
                success: true,
                jwtToken,
                email,
                name: user.name
            })
        

    } catch (error) {
        res.status(500).json({ error: "Internal server error", success: false });
    }
};

module.exports = {
    signup,
    login
};