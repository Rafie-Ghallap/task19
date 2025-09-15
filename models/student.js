const mongoose = require('mongoose');


const students = new mongoose.Schema({
    firstName : {
        type : String,
        required : true
    },
    lastName : {
        type : String,
        required : true
    },
    username : {
        type : String,
        required : true
    },
    course : {
        type : String,
        required : true
    },
    grade:{
        type:String,
        required:true
    },
})


const studentsData = mongoose.model('students', students)
module.exports = {studentsData}