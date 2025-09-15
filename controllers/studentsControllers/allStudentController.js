const {studentsData} = require("../../models/student")

const allStudent = async (req, res) => {
    try {
        const getStudents = await studentsData.find();
        if(getStudents.length === 0){
            return res.json("student not found");
        }

        return res.json(getStudents);
        
    } catch (error) {
        return res.status(500).json({ message: "Error get student", error: error.message });
    }
    
}


module.exports = { allStudent }