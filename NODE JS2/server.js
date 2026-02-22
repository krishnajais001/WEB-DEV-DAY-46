
const express = require('express');

const app = express(); // created a server instance
app.listen(2000); // server ko strt krne ke liye 2000 is port number

// app.get("/",function(req,res){
//     res.send(`Hello krishna`);
// })

// app.get("/home",(req,res)=>{
//     res.send(`Home Page`);
// })
let date = new Date();

app.get("",(req,res)=>{
    res.send(date);
})