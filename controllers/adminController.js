const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Initialize admin account
const initializeAdmin = async () => {
    try {
        const existingAdmin = await Admin.findOne({ username: process.env.ADMIN_USERNAME });
        if (!existingAdmin) {
            const admin = new Admin({
                username: process.env.ADMIN_USERNAME,
                password: process.env.ADMIN_PASSWORD
            });
            await admin.save();
            console.log('Admin account created');
        }
    } catch (err) {
        console.error('Error initializing admin:', err.message);
    }
};

// Login admin
const loginAdmin = async (req, res) => {
    const { username, password } = req.body;
    
    try {
        const admin = await Admin.findOne({ username });
        
        if (!admin) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }
        
        const isMatch = await admin.comparePassword(password);
        
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }
        
        const payload = {
            admin: {
                id: admin.id,
                username: admin.username
            }
        };
        
        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '24h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token, admin: { username: admin.username } });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

module.exports = { loginAdmin, initializeAdmin };