const test = require("node:test");
const assert = require("node:assert/strict");
const MinHeap = require("../heap");

test("MinHeap orders by executeAt then higher priority", () => {
  const heap = new MinHeap((a, b) => {
    if (a.executeAt !== b.executeAt) {
      return a.executeAt < b.executeAt;
    }
    return a.priority > b.priority;
  });

  heap.insert({ id: 1, executeAt: 2000, priority: 2 });
  heap.insert({ id: 2, executeAt: 1000, priority: 1 });
  heap.insert({ id: 3, executeAt: 2000, priority: 9 });

  assert.equal(heap.extractMin().id, 2);
  assert.equal(heap.extractMin().id, 3);
  assert.equal(heap.extractMin().id, 1);
});

test("extractMin returns null when heap is empty", () => {
  const heap = new MinHeap();
  assert.equal(heap.extractMin(), null);
});
