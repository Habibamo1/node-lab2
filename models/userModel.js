const mongoose = require("mongoose");

const userSchema = mongoose.Schema({

    name: {
        type: String,
        required: [true, "Name is required"],
        maxlength: [50, "Name too long"]
    },
    address: String,
    balance: {
        type: Number,
        default: 0,
        min: [0, "Balance cannot be negative"],
        max: [1000000, "Balance too high"]
    },

    phone: {
        type: String,
        required: [true, "Phone is required"]
    },
    accounts: [{
        type: mongoose.Schema.Types.ObjectId, ref: "Acc"
    }]
    ,
    pass: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be 6 characters"]
    },
    photo: { type: String }
})


const User = mongoose.model("User", userSchema)
module.exports = User;