const test = require("node:test");
const assert = require("node:assert/strict");
const { Scheduler, Task } = require("../scheduler");

test("Scheduler executes due tasks in correct order", () => {
  const scheduler = new Scheduler();
  const now = Date.now();

  scheduler.addTask(new Task(1, "later-low", 1, now - 10));
  scheduler.addTask(new Task(2, "earliest", 5, now - 20));
  scheduler.addTask(new Task(3, "later-high", 10, now - 10));

  scheduler.runDueTasks();

  const executed = scheduler.getExecutedTasks().map((task) => task.id);
  assert.deepEqual(executed, [2, 3, 1]);
});

test("createTask computes future executeAt and stores pending task", () => {
  const scheduler = new Scheduler();
  const createdTask = scheduler.createTask("demo", 4, 2);

  assert.equal(createdTask.name, "demo");
  assert.equal(createdTask.priority, 4);
  assert.ok(createdTask.executeAt >= Date.now() + 1500);
  assert.equal(scheduler.getPendingTasks().length, 1);
});
