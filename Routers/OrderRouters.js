const express=require('express');
const router=express.Router();
const Orderdb=require('../database/Orderdata.js');
const {getallorder, addorder, deleteorder} = require('../function.js/Ordercontrol.js');  

router.get('/', getallorder);
router.post('/add', addorder);
router.delete('/deleteorder', deleteorder);

module.exports= router; 