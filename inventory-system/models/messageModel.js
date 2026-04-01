const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
    from: String, // tạm dùng string cho nhanh
    to: String,
    messageContent: {
        type: {
            type: String,
            enum: ["file", "text"]
        },
        text: String
    }
}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);