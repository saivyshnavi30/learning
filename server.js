//Node.js
const http = require ("http");
const server = http.createServer((req, res)=> {
    if(res.url === "/"){
        res.end("Home Page");
    }else if(res.url === "/about"){
        res.end("About Page");
    }else {
        res.end("404 Page not found");
    }
});
server.listen(3000, ()=> {
    console.log("server is listening on port 3000");
})


//express.js
const express = require("express");
const app = express();
app.get("/",(req,res)=>{
    res.send("HomePage!");

});

app.listen(3000, ()=> {
    console.log("Server started on port 3000");
});

app.get("/users",(res,req)=>{
    res.json({name: "sai vyshnavi",role: "Student"});
});

app.use(express.json());
app.post("/login",(res,req)=>{
    const {email}= req.body;
    res.send(`Email:${email}`);
});


//Middleware
const  logger = (req,res,next)=>{
    console.log(req.method,req.url);
      next(); 
    };
    app.use(logger);

    //database
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/testdb')
    .then(()=>console.log('DB connect'));

const userschema = new mongoose.Schema({
    name: String,
    email:string
});
const user = mongoose.model("User",userschema);