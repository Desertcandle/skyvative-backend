import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import serverless from "serverless-http";
import Contact from "../models/Contact.js";

dotenv.config();

const app = express();
app.use(cors({
  origin: ["https://skyvative.vercel.app", "http://localhost:5173"],
  methods: ["GET", "POST"],
  credentials: true
}));
app.use(express.json());

// MongoDB connection
if (!mongoose.connection.readyState) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.error("❌ MongoDB Error:", err));
}

// Routes
app.post("/api/contact", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(200).json({ message: "Message stored successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving message" });
  }
});

app.get("/api/clients", async (req, res) => {
  try {
    const clients = await Contact.find();
    res.status(200).json(clients);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching client info" });
  }
});

export default serverless(app);


// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";
// import Contact from "../models/Contact.js";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// // MongoDB connection
// console.log("MongoDB URI:", process.env.MONGO_URI);
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Error:", err));

// // API route
// app.post("/api/contact", async (req, res) => {
//   try {
//     const contact = new Contact(req.body);
//     await contact.save();
//     res.status(200).json({ message: "Message stored successfully" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error saving message" });
//   }
// });

// //ApI to get client info
// app.get("/api/clients", async (req, res) => {
//   try {
//     const clients = await Contact.find();
//     res.status(200).json(clients);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error fetching client info" });
//   }
// }
// );  


// const PORT = 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
