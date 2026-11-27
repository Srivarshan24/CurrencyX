const express = require('express')
const cors = require('cors');
require('dotenv').config
const PORT =5000;
app.use(cors);
const PORT =process.env.PORT;
const app=express();
app.listen(PORT);
// app.use(cors);
// express.length('/', (req,res)=>{
//     res.send("this is response from user")
// })
// app.get('/weather',(req,res)=>{
//     res.json([{
//         name:"varshan",
//     }])
// })
app.get('/',(req,res)=>{
    res.send("APP IS WORKING");
})

mongoose.connect(process.env.MONGO_URL)
.then((res)=>console.log("mongo db is connected!!"))
.catch((error={console.log(error)}))