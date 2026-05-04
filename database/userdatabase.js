const { default: mongoose } = require("mongoose");
let usreSchema= new mongoose.Schema({
    name:{type:String,
     required:true,
        minlength:3,
        maxlength:30
    },
    email:
    {type:String, 
    required:true,
        unique:true,
},
    password:
    {
     type:String,
    required:true,
    minlength:6
},
age:{
    type:Number,
    required:true,
    min:18,
    max:100
}
});


let userdb= mongoose.model("mycollection",usreSchema);
module.exports=userdb;