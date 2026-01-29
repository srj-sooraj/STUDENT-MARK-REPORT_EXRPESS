import express from "express"
import connection from "./connection.js";
import routes from './router/student.router.js'
const app = express()
app.use(express.json())


app.use(express.static("../frontend"))
app.use('/api',routes)


connection()
    .then(()=>{
       app.listen(3000,()=>{  
    console.log("http://localhost:3000");
    
    }) 
    })
    .catch((err)=>{
        console.log(err);
        
    })