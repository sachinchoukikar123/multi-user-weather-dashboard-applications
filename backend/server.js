const express = require("express");
const cors = require ("cors");
require("dotenv").config();

const connectDB= require("./config/db");

const app=express();

connectDB();


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});


app.use("/api/auth",require("./routes/auth"));
app.use("/api/cities",require("./routes/city"));
app.use("/api/ai", require("./routes/ai"));

app.listen(5000, "127.0.0.1",() => {
    console.log("Server running on port 5000");
}

);