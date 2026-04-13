class Task {
  constructor(id, name, priority, executeAt) {
    if (id === undefined || id === null) {
      throw new Error("Task id is required.");
    }
    if (!name) {
      throw new Error("Task name is required.");
    }
    if (!Number.isFinite(priority)) {
      throw new Error("Task priority must be a number.");
    }
    if (!Number.isFinite(executeAt)) {
      throw new Error("Task executeAt must be a timestamp number.");
    }

    this.id = id;
    this.name = name;
    this.priority = priority;
    this.executeAt = executeAt;
  }
}

module.exports = Task;
