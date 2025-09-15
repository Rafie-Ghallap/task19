const express = require('express');
const router = express.Router();

const { register } = require('../controllers/authControllers/registerController');
const { verifyAccount } = require('../controllers/authControllers/verifiedAccountController');
const {login} = require('../controllers/authControllers/loginController');
const {sendOtp} = require('../controllers/authControllers/sendOtpController');
const { newPassword } = require('../controllers/authControllers/newPasswordController');



router.post('/register', register);
router.post('/verifyAccount',verifyAccount);
router.post('/login', login);
router.post('/sendOtp',sendOtp);
router.post('/newPassword',newPassword);




module.exports = router;