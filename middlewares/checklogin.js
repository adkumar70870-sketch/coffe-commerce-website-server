const jwt = require('jsonwebtoken');
function checklogin(req, res, next) {
try {
let header=req.headers.authorization;
if(!header){
    return res.status(401).send("heder not found");
}
let token=header.split(" ")[1];
if(!token){
    return res.status(401).send("token not found ");
} 
jwt.verify(token, "thisisyoursecretkey")
next();
}

catch (error) {
    console.log(error);
    res.status(500).send("server error");
}
}
module.exports=checklogin;