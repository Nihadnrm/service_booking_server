const dotenv=require("dotenv").config()
const cors=require("cors")
const express=require("express")
const connection=require("./connection/connection")
const route=require("./routes/route")

const server=express()
server.use(express.json())
server.use(cors())
server.use(route)


const port=4000||process.env.PORT

server.listen(port,()=>{
    console.log("server running at",port);
    
})


