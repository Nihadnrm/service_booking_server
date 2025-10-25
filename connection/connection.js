const mongoose=require("mongoose")
mongoose.connect(process.env.DBCONNECT).then(()=>{
    console.log("connected with mongodb atlas");
    
}).catch((err)=>{
    console.log(err);
    
})