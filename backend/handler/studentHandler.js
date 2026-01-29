import studentSchema from '../models/student.model.js'

export async function getStudents(req,res){
    console.log("get students");
    
    const students = await studentSchema.find()
    return res.status(200).json(students)

}


export async function addStudents(req,res){
    const student= req.body
    const data = await studentSchema.create({...student})
    console.log(data);
    
    return res.status(200).json({msg:'student added'})
}


export async function updateStudent(req, res) {
    const { id } = req.params
    const updatedData = req.body

    await studentSchema.findByIdAndUpdate(id, updatedData)
    res.status(200).json({ msg: "Student updated" })
}

export async function deleteStudent(req, res) {
    const { id } = req.params

    await studentSchema.findByIdAndDelete(id)
    res.status(200).json({ msg: "Student deleted" })
}