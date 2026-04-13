const MinHeap = require("./heap");
const Task = require("./task");

class Scheduler {
  constructor() {
    this.taskHeap = new MinHeap((a, b) => {
      if (a.executeAt !== b.executeAt) {
        return a.executeAt < b.executeAt;
      }
      return a.priority > b.priority;
    });

    this.executedTasks = [];
    this.executionLogs = [];
    this.intervalId = null;
    this.nextTaskId = 1;
    this.executionCount = 0;
  }

  addTask(task) {
    if (!(task instanceof Task)) {
      throw new Error("addTask expects an instance of Task.");
    }
    this.taskHeap.insert(task);
  }

  start() {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      this.runDueTasks();
    }, 1000);
  }

  stop() {
    if (!this.intervalId) return;
    clearInterval(this.intervalId);
    this.intervalId = null;
  }

  runDueTasks() {
    const now = Date.now();

    while (!this.taskHeap.isEmpty()) {
      const nextTask = this.taskHeap.peek();

      if (nextTask.executeAt > now) break;

      const taskToExecute = this.taskHeap.extractMin();
      this.executeTask(taskToExecute);
    }
  }

  executeTask(task) {
    const executedAt = Date.now();
    this.executionCount += 1;
    console.log(
      `[EXECUTE #${this.executionCount}] id=${task.id}, name="${task.name}", priority=${task.priority}, executeAt=${new Date(task.executeAt).toLocaleString()}, executedAt=${new Date(executedAt).toLocaleString()}`
    );
    this.executedTasks.push(task);
    this.executionLogs.push({
      taskName: task.name,
      timestamp: executedAt,
    });
  }

  getExecutedTasks() {
    return [...this.executedTasks];
  }

  getPendingTasks() {
    return this.taskHeap
      .toArray()
      .slice()
      .sort((a, b) => {
        if (a.executeAt !== b.executeAt) {
          return a.executeAt - b.executeAt;
        }
        return b.priority - a.priority;
      });
  }

  getExecutionLogs() {
    return [...this.executionLogs];
  }

  createTask(name, priority, delayInSeconds) {
    if (!name) {
      throw new Error("Task name is required.");
    }
    if (!Number.isFinite(priority)) {
      throw new Error("Task priority must be a number.");
    }
    if (!Number.isFinite(delayInSeconds) || delayInSeconds < 0) {
      throw new Error("delayInSeconds must be a non-negative number.");
    }

    const executeAt = Date.now() + delayInSeconds * 1000;
    const task = new Task(this.nextTaskId++, name, priority, executeAt);
    this.addTask(task);
    return task;
  }
}

module.exports = { Scheduler, Task };
