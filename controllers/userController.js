const User = require("../models/userModel");

const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
const SECRET_KEY = "your_secret_key";

async function createUser(data) {
    const salt = await bcrypt.genSalt(10);
    data.pass = await bcrypt.hash(data.pass, salt)

    return await User.create(data);
}

async function getAllUser() {
    return await User.find();

}

async function getById(id) {
    return await User.findById(id);


}

async function login(name, pass) {
    const user = await User.findOne({ name });
    if (!user) throw new Error("User not found");


    const validPass = await bcrypt.compare(pass, user.pass);
    if (!validPass) throw new Error("Invalid password")


    const token = jwt.sign(
        { userId: user._id, name: user.name },
        SECRET_KEY,
        { expiresIn: "1h" }
    );
    return { message: "Login successful", token, userId: user._id };


}


async function makeTranscation({ senderId, reciverId, amount }) {

    let sender = await User.findOne({ _id: senderId });
    let reciver = await User.findOne({ _id: reciverId });
    if (sender.balance < amount) throw new Error("Insufficient balance");

    console.log(reciverId);
    sender.blance -= amount;
    reciver.blance += amount * 1;
    await sender.save();
    await reciver.save();
}

module.exports = { createUser, getAllUser, getById, login, makeTranscation }