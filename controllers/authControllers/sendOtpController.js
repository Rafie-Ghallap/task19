const { usersData } = require("../../models/users");
const { otpData } = require("../../models/otp");

const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email ) {
            return res.status(400).json({ message: "Email and OTP code are required" });
        }

        const checkUser = await usersData.findOne({ email });
        if (!checkUser) {
            return res.status(404).json({ message: "User not found" });
        }
        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        const newOtp = new otpData({ email, otpCode });
        await newOtp.save();
        res.status(200).json({ message: "OTP sent successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
module.exports = { sendOtp };