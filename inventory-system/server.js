const express = require("express");
const app = express();

// ✅ ĐÚNG
const connectDB = require("./config/db");

connectDB();

app.use(express.json());

// ✅ ĐÚNG
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/inventory", require("./routes/inventoryRoutes"));
app.use("/api/messages", require("./routes/messageRoutes"));
app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});