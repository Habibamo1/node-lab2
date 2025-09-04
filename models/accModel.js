const mongoose = require("mongoose");

const accSchema = mongoose.Schema({
    accN: {
        type: String,
        required: [true, "num is required"],
        unique: true,
        minlength: [8, "num too short"]
    },

    balance: {
        type: Number,
        default: 0,                              
        min: [0, "Balance can't be negative"]   
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        
        ref: 'User',
        required: [true, "Owner is required"]    
    }
}, { timestamps: true });

const Acc = mongoose.model("Acc", accSchema)
module.exports = Acc;