const router = require('express').Router();
const { json } = require('express');
const productdb = require('../database/productdatabase.js');
const jwt = require('jsonwebtoken');

let getAllProduct = async (req, res) => {
    let data= await productdb.find();
    res.send(data);
};
let addproduct = async (req, res) => {
    let data = req.body;
    let newproduct = await productdb.create(data);
    res.send(newproduct);
};
let findproduct=async (req, res) => {
    let id = req.query.id;
    let data = await productdb.findById(id);
    if (!data) {
        return res.send("product not found");
    }
    res.send(data);
};

let updateproduct = async (req, res) => {
try{
    


    let id = req.query.id;
    let data = req.body;
    let updataproduct = await productdb.findByIdAndUpdate(id, data, { returnDocument: "after" });
    if (!updataproduct) {
        return res.send("product not found");
    }
    res.send(updataproduct);
}
catch(error){
    console.log(error);
    res.status(500).send("server error");
};
}
let deleteproduct = async (req, res) => {
    let id = req.query.id;
    let deleteproduct = await productdb.findByIdAndDelete(id);  
    if (!deleteproduct) {
        return res.send("product not found");
    }   
    res.send("product deleted");
};

module.exports = { getAllProduct, addproduct, findproduct, updateproduct, deleteproduct };