const express = require("express");
const router = express.Router();
const Message = require("../models/messageModel");

// GET messages giữa 2 user
router.get("/:userID", async (req, res) => {
    const currentUser = req.headers.userid;
    const otherUser = req.params.userID;

    const messages = await Message.find({
        $or: [
            { from: currentUser, to: otherUser },
            { from: otherUser, to: currentUser }
        ]
    }).sort({ createdAt: 1 });

    res.json(messages);
});

// POST gửi message
router.post("/", async (req, res) => {
    const currentUser = req.headers.userid;
    const { to, text, file } = req.body;

    let type = "text";
    let content = "";

    if (file) {
        type = "file";
        content = file;
    } else {
        content = text;
    }

    const message = new Message({
        from: currentUser,
        to,
        messageContent: {
            type,
            text: content
        }
    });

    await message.save();
    res.json(message);
});

// GET message cuối mỗi user
router.get("/", async (req, res) => {
    const currentUser = req.headers.userid;

    const messages = await Message.aggregate([
        {
            $match: {
                $or: [
                    { from: currentUser },
                    { to: currentUser }
                ]
            }
        },
        { $sort: { createdAt: -1 } },
        {
            $addFields: {
                otherUser: {
                    $cond: [
                        { $eq: ["$from", currentUser] },
                        "$to",
                        "$from"
                    ]
                }
            }
        },
        {
            $group: {
                _id: "$otherUser",
                lastMessage: { $first: "$$ROOT" }
            }
        }
    ]);

    res.json(messages);
});

module.exports = router;