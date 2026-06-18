const express = require("express");
const app = express();
const users = require("./routes/user.js")
const posts = require("./routes/post.js")
const cookieParser = require("cookie-parser");
const session  = require("express-session")

app.use(session({secret : "mysupersecretstring"}))

app.get("/test",(req,res)=>{
    res.send("test successfull")
})

app.listen(3000, () => {
  console.log("server is listening to port 3000");
});


// app.use(cookieParser());

// app.get("/getcookies",(req,res)=>{
//     res.cookie("greet","namaste");
//     res.cookie("origin","India");
//     res.cookie("sky","blue");
//     res.send("We sent a cookie");
// })

// app.get("/",(req,res)=>{
//     let {name ="anonymous"} =req.cookies;
//     res.send("hi, jiya");
// })

// app.use("/users",users);
// app.use("/posts",posts);

