const express=require('express');
const router=express.Router();
const productdb=require('../database/productdatabase.js');
const {getAllProduct, addproduct, findproduct, updateproduct, deleteproduct} = require('../function.js/productcontrol.js');  
const checklogin = require('../middlewares/checklogin.js');

router.get('/', getAllProduct);
router.post('/register', addproduct);
router.post('/find', findproduct);
router.put('/update', checklogin, updateproduct);
router.delete('/delete', checklogin, deleteproduct);





module.exports= router;