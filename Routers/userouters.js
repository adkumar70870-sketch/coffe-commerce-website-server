const express=require('express');
const router=express.Router();
const usermodel=require('../database/userdatabase.js');
const userdb=require('../database/userdatabase.js');
const { getalluser, registeruser, updateuser, deleteuser,loginuser } = require('../function.js/usercontrolar.js');


router.get('/',getalluser);
router.post('/register', registeruser);
router.post('/login', loginuser);
router.put('/update', updateuser);
 router.delete('/delete', deleteuser);

module.exports = router;