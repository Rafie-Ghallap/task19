const { usersData } = require("../../models/users");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const login = async (req, res) => {
    try {
        const { usernameOrEmail, password } = req.body;
        if(!usernameOrEmail || !password){
            return res.status(400).json({ message: "Username and password are required" });
        }

        const getUser = await usersData.findOne({ $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }] });
        if (!getUser) {
            return res.status(404).json({ message: "User not found" })
        }
        const isMatch = await bcrypt.compare(password, getUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }
        const token = jwt.sign({ username: getUser.username, email: getUser.email, role: getUser.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
       req.session.token = token;
        res.status(200).json({ message: "Login successful"});
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
module.exports = { login };