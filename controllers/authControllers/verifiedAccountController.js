const { usersData } = require("../../models/users");
const { otpData } = require("../../models/otp");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const verifyAccount = async (req, res) => {
    try {
        const { email, otpCode } = req.body;
        if (!email || !otpCode) {
            return res.status(400).json({ message: "Email and OTP code are required" });
        }

        const checkUser = await usersData.findOne({ email });
        if (!checkUser) {
            return res.status(404).json({ message: "User not found" });
        }

        if (checkUser.isVerified) {
            return res.status(400).json({ message: "User is already verified" });
        }

        const checkOtp = await otpData.findOne({ email, otpCode });
        if (!checkOtp) {
            return res.status(400).json({ message: "OTP is expired" });
        }

        if(checkOtp.otpCode !== otpCode){
            return res.status(400).json({ message: "Invalid OTP code" });
        } 

        await otpData.findOneAndDelete({ email: email });
        await usersData.findOneAndUpdate({ email: email }, { isVerified: true });

        const token = jwt.sign({ email, username: checkUser.username , role: checkUser.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        req.session.token = token;
        res.status(200).json({ message: "Account verified successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = { verifyAccount };
