const routers = require('express').Router();
const userdb = require('../database/userdatabase.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

let getalluser = async (req, res) => {
    let data = await userdb.find();
    res.send(data);
};
let registeruser = async (req, res) => {
    let data = req.body;
    let exgistuser = await userdb.findOne({ email: data.email });
    if (exgistuser) {
        return res.status(400).send("email already exist");
    }

    let hashpassword = await bcrypt.hash(data.password, 10);
    let newuser = await userdb.create({ ...data, password: hashpassword });

    if (!newuser) {
        return res.send("user not created");
    }
    res.send(newuser);
};
let loginuser = async (req, res) => {
    try{
        let data = req.body;
    let exgistuser = await userdb.findOne({ email: data.email});
    let ismatch=await bcrypt.compare(data.password, exgistuser.password)
    if(ismatch)
    if (!exgistuser) {
        res. status(400).send("invalid email")
    }
    if (!ismatch) {
        return res. status(400).send("invalid password");
    }
    if (exgistuser.password == ismatch) {
        return res.send("login success");
    }
let token=jwt.sign({userId: exgistuser._id}, "thisisyoursecretkey")

     res.send({exgistuser, token});
    } 
    
    catch (error) {
        console.log(error);
        res.status(500).send("server error");
    }
};
let updateuser = async (req, res) => {
    let id = req.query.id;
    let data = req.body;
    let updatauser = await userdb.findByIdAndUpdate(id, data, { new: true });
    if (!updatauser) {
        return res.send("user not found");
    }
    res.send("user updated successfully!");
};
let deleteuser = async (req, res) => {
    let id = req.query.id;
    let deleteuser = await userdb.findByIdAndDelete(id);
    if (!deleteuser) {
        return res.send("user not found");
    }
    res.send("user deleted successfully!");
};

module.exports = { getalluser, registeruser, updateuser, deleteuser, loginuser };