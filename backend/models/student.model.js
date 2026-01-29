import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name:{type:String,required:[true,"students name must be required"],trim:true},
    age : {type:Number,required:[true,"students age must be required"]},
    class:{type:String,required:[true,"students class must be required"],trim:true},
    chem : {type:Number,required:true,lowercase:true},
    phy : {type:Number,required:true,lowercase:true},
    bio : {type:Number,required:true,lowercase:true},
    maths : {type:Number,required:true,lowercase:true},
    
})

export default mongoose.model('student',studentSchema)