const express = require("express");
require("dotenv").config();
const connectDB=require("./config");
const router = require("./routes");
const cors = require("cors");


const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(router);



connectDB().then(()=>{

    app.listen(8000 || process.env.PORT ,()=>{
        console.log("Server is live on port 8000");
    });
    
});