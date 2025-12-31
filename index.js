
//7. import dotenv
require("dotenv").config() //loads .env file content into process.env by default

//1.import express
const express = require("express")

//5. import cors
const cors = require("cors")

// 8. import routes
const router = require("./router")

//11. import connection file
require("./db/connection")

//2.create server 
const bookstoreserver = express()

// 6. tellserver to use cors
bookstoreserver.use(cors())



// 10. parse request
bookstoreserver.use(express.json())

//9.tell server to use router 
bookstoreserver.use(router)

//to view/use images that are stored in the server
bookstoreserver.use("/Imguploads",express.static("./Imguploads"))

//3.create port
const PORT = 3000

//4.tell server to listen
bookstoreserver.listen(PORT,()=>{
    console.log(`bookstore server is started at port number : ${PORT},waiting forclient req`);
    
})

bookstoreserver.get("/",(req,res)=>{
    res.status(200).send(`book store server started and waiting for client requests`)
})

// bookstoreserver.post("/",(req,res)=>{
//     res.status(200).send(`post request`)
// })