const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app=express();

app.use(cors());
app.use(express.json());

const imageRoutes = require("./Routes/upload");
app.use("/api/v1/upload",imageRoutes);


app.listen(3000,() =>{
    console.log(`server is running 3000`);
});

