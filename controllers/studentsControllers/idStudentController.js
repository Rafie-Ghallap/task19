const {studentsData} = require("../../models/student")

const Student = async (req, res) => {
    try {
        const { id } = req.params;
        const getStudent = await studentsData.findById({_id:id});
        if(!getStudent){
            return res.json("student not found");
        }

        return res.json(getStudent);
        
    } catch (error) {
        return res.status(500).json({ message: "Error get student", error: error.message });
    }
    
}


module.exports = { Student }