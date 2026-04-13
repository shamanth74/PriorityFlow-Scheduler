const { Scheduler } = require("../scheduler");

const scheduler = new Scheduler();
scheduler.start();

function createTask(req, res) {
  try {
    const { name, priority, delayInSeconds } = req.body;
    const numericPriority = Number(priority);
    const numericDelay = Number(delayInSeconds);

    const createdTask = scheduler.createTask(name, numericPriority, numericDelay);
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

function getPendingTasks(req, res) {
  res.json(scheduler.getPendingTasks());
}

function getExecutedTasks(req, res) {
  res.json(scheduler.getExecutedTasks());
}

function getExecutionLogs(req, res) {
  res.json(scheduler.getExecutionLogs());
}

module.exports = {
  createTask,
  getPendingTasks,
  getExecutedTasks,
  getExecutionLogs,
};
