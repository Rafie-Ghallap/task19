const mongoose = require('mongoose');

const otp = new mongoose.Schema({
    email:{
        type:String,
        required:true,
    },
    otpCode:{
        type:String,
        required:true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 5 * 60
    }
})

const otpData = mongoose.model('otps',otp);

module.exports = {otpData};