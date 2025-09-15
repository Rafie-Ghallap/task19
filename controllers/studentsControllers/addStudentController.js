const {studentsData} = require("../../models/student")

const addStudent = async (req, res) => {
    try {
        const { firstName, lastName, username, course, grade} = req.body;
        if(!firstName || !lastName || !username || !course || !grade){
             return res.status(400).json({message : "All inputs are required"})
        }
        const checkStudent = await studentsData.findOne({username});
        if(checkStudent){
            return res.status(400).json({ message: "Username already exists" });
        }
        const newStudent = new studentsData({
            firstName, 
            lastName, 
            username, 
            course, 
            grade

        })
        await newStudent.save();
        return res.status(200).json({message:"Add Student successfull"})
        
    } catch (error) {
        return res.status(500).json({ message: "Error get student", error: error.message });
    }
    
}


module.exports = { addStudent }