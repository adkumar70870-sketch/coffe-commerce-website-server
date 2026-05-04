console.log('Hello, World!');

// const {add,subtract,multiply,divide}=require('./math')
// console.log(add(5, 3)); // Output: 8
// console.log(subtract(5, 3));    
// console.log(multiply(5, 3));
// console.log(divide(5, 3));



// const path= require('path');

// console.log (path.join("home","file","sem1","text.txt"));
// console.log (path.basename("home","file","sem1","text.txt"));
// console.log (path.dirname("home","file","sem1","text.txt",""));
// console.log (path.extname("home","file","sem1","text.txt"));


// const fs = require('fs');



//  let data=fs.readFileSync('./example.txt', 'utf-8');
// console.log(data);

// let data2=fs.appendFileSync('./example.txt',"content added");
// console.log(data2);


// const fs = require('fs');
// fs.writeFile('./example.txt', 'Hello, World!', (err) => {
//     if (err) {
//     console.log('File has been created!');
// }});
//  console.log(fs.appendFile('./example.txt',"how are you?", (err) => {
//     if(err){
//         console.error('Error writing to file:', err);
//     }
//     else{
//         console.log('File has been updated!');
//     }
// }));

// fs.readFile('./example.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//     } else {        
//         console.log('File content:', data);
//     }
// });
// const fs= require('fs');
// let home=fs.readFileSync('./temp/home.html','utf-8');
// let about=fs.readFileSync('./temp/about.html','utf-8');
//   let css=fs.readFileSync('./temp/home.css','utf-8');  


// const http = require('http');

// const server = http.createServer();
// server.on('request', (req, res)=>{
//     if(req.url === '/'){
//         res.end(home);
//     }
//     else if(req.url === '/about'){
//         res.end(about);
//     }
//     else if (req.url=== '/home.css'){
//     res.end(css);
//     }
// });




// server.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });

// const fs= require('fs');

//  let home=fs.readFileSync('./temp/home.html','utf-8');
// let about=fs.readFileSync('./temp/about.html','utf-8');

// hello world

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const userRouter = require('./Routers/userouters.js');
const productRouter = require('./Routers/productrouters.js');
const OrderRouters = require('./Routers/OrderRouters.js');
 const server = express();
 server.use(cors());                                          
  server.use(express.json());
  


server.use("/user",userRouter);
server.use("/product",productRouter);
server.use("/order",OrderRouters );

mongoose.connect('mongodb://localhost:27017/mtdb2')
    .then(() => {
        console.log('Connected to MongoDB');    
    });


server.listen(3000, () => {
     console.log('Server is running on port 3000');
 });