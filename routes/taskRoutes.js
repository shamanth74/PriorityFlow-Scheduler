const express = require("express");
const {
  createTask,
  getPendingTasks,
  getExecutedTasks,
  getExecutionLogs,
} = require("../controllers/taskController");

const router = express.Router();

router.post("/tasks", createTask);
router.get("/tasks", getPendingTasks);
router.get("/executed", getExecutedTasks);
router.get("/logs", getExecutionLogs);

module.exports = router;
