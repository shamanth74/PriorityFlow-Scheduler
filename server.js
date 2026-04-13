const express = require("express");
const cors = require("cors");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "task-scheduler" });
});
app.use("/", taskRoutes);

app.listen(PORT, () => {
  console.log(`Task scheduler API running on port ${PORT}`);
});
