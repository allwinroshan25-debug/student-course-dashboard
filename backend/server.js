const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/auth", authRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.json({
    message: "Student Course Dashboard API is running!"
  });
});

app.get("/courses", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Full Stack Web Development",
      instructor: "John David",
      progress: 75,
      status: "In Progress"
    },
    {
      id: 2,
      name: "Python Programming",
      instructor: "Priya Kumar",
      progress: 60,
      status: "In Progress"
    },
    {
      id: 3,
      name: "Database Management",
      instructor: "Arun Kumar",
      progress: 100,
      status: "Completed"
    },
    {
      id: 4,
      name: "Digital Marketing",
      instructor: "Anitha Sharma",
      progress: 50,
      status: "In Progress"
    }
  ]);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});