require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

//app.use("/documents", require("./routes/documents"));

app.listen(5000, () => console.log("Server running on port 5000"));
