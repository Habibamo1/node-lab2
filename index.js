const express = require("express");
const mongoose = require("mongoose")
const userRoute = require("./routes/userRoute")
const accRoute = require("./routes/accRoute");

const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use("/",userRoute);

app.use("/", accRoute);
app.use("/uploads", express.static("uploads"));
main().catch(err => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/bank")
}


app.listen(5000, () => {
    console.log("Server running on port 5000");
});
