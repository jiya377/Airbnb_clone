const express = require("express");
const router = express.Router();

//Index - posts 
router.get("/",(req,res)=>{
    res.send("Get for posts ");
})

//Show - posts 
router.get("/:id",(req,res)=>{
    res.send("get for posts id");
})

//Post  - posts 
router.post("/",(req,res)=>{
    res.send("post for posts ");
})

//Delete - posts 
router.delete("/:id",(req,res)=>{
    res.send("delete for posts ");
})

module.exports = router;