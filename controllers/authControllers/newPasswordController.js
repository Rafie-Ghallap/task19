const { usersData } = require("../../models/users");
const { otpData } = require("../../models/otp");
const bcrypt = require('bcrypt');

const newPassword = async (req, res) =>{
    try {
        const { email, otp, newPassword, confirmPassword } = req.body;
        if (!email || !otp || !newPassword || !confirmPassword) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const checkUser = await usersData.findOne({ email });
        if (!checkUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const checkOtp = await otpData.findOne({ email },{ otpCode:otp});
        if (!checkOtp) {
            return res.status(400).json({ message: "OTP is expired" });
        }
        if (checkOtp.otpCode !== otp) {
            return res.status(400).json({ message: "Invalid OTP code" });
        }

        if(newPassword.length < 8){
            return res.status(400).json({ message: "Password must be at least 8 characters long" });
        }   

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        if(await bcrypt.compare(newPassword, checkUser.password)){
            return res.status(400).json({ message: "New password must be different from the old password" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await usersData.findOneAndUpdate({ email: email }, { password: hashedPassword });
        await otpData.findOneAndDelete({ email: email });

        res.status(200).json({ message: "Password updated successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });

    }
}

module.exports = { newPassword };