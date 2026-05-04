const mongoose = require('mongoose');
let orderSchema=new mongoose.Schema({
   products:[
    {
        name:String,
        price:Number,
        quantity:Number,
        imgUrl:String,
    }
   ],
   totalPrice:Number,
   totalquantity:Number,
      

});
let Orderdb =mongoose.model("ordercollection",orderSchema);

module.exports=Orderdb;