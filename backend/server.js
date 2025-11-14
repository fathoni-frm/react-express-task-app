const express = require("express");
const cors = require("cors");
require("dotenv").config(); 

const db = require("./config/db.config");
const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes"); //import route task

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes); //gunakan route task

app.get("/", (req, res) => {
  res.send("Server API berhasil berjalan!");
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});