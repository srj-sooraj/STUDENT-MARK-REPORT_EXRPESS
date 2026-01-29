 import mongoose from 'mongoose';

export default async function connection(){
    try {
        const db = await mongoose.connect('mongodb://127.0.0.1:27017/collegeData');
        console.log('database connected');
        return db;
    } catch (error) {
        console.log(error,'datatbase connection error');
        
    }
}