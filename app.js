require("dotenv").config();
const express = require("express");
const path = require("node:path");
const app = express();
const PORT = process.env.PORT;

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

// app.get("/",(req,res)=>{
//     res.send("Hello World");
// });

const indexRouter = require("./routes/indexRouter");


app.use(express.urlencoded({ extended: true }));

app.use("/",indexRouter);


app.use((err,req,res,next)=>{
    console.error(err);
    res.status(500).send("Internal Server Error");
});

app.listen(PORT,(error)=>{
    if(error){
        throw error;
    }
    console.log(`My express app listening on port ${PORT}`);
}); 