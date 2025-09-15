const {studentsData} = require("../../models/student")

const editStudent = async (req, res) => {
    try {
        const { firstName, lastName, course, grade} = req.body;
        const { id } = req.params;
        if(!id){
             return res.status(400).json({message : "Id is required"})
        }
        const getStudent = await studentsData.findById({_id:id});
        if(!getStudent){
            return res.status(400).json({ message: "Username not found" });
        }
        
        await studentsData.updateOne({_id:id},{firstName, lastName , course, grade})
       
        return res.status(200).json({message:"Edit Student successfull"})
        
    } catch (error) {
        return res.status(500).json({ message: "Error get student", error: error.message });
    }
    
}


module.exports = { editStudent }