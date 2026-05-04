const routers = require('express').Router();
const orderdb = require('../database/Orderdata.js');

let getallorder = async (req, res) => {
    let data = await orderdb.find();
    res.send(data);
}
let addorder = async (req, res) => {
    let data = req.body;
    let neworder = await orderdb.create(data);
    res.send(neworder);
}
let deleteorder = async (req, res) => { 
    let id = req.query.id;
    let deleteorder = await orderdb.findByIdAndDelete(id);
    res.send(deleteorder);
}  
 module.exports = { getallorder, addorder, deleteorder,};