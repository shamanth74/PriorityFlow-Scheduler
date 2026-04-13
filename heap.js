class MinHeap {
  constructor(compareFn) {
    this.items = [];
    this.compare = compareFn || ((a, b) => a < b);
  }

  size() {
    return this.items.length;
  }

  isEmpty() {
    return this.size() === 0;
  }

  peek() {
    return this.items[0] ?? null;
  }

  insert(value) {
    this.items.push(value);
    this.heapifyUp(this.size() - 1);
  }

  extractMin() {
    if (this.isEmpty()) return null;
    if (this.size() === 1) return this.items.pop();

    const min = this.items[0];
    this.items[0] = this.items.pop();
    this.heapifyDown(0);
    return min;
  }

  toArray() {
    return [...this.items];
  }

  heapifyUp(index) {
    let currentIndex = index;

    while (currentIndex > 0) {
      const parentIndex = this.getParentIndex(currentIndex);

      if (this.compare(this.items[currentIndex], this.items[parentIndex])) {
        this.swap(currentIndex, parentIndex);
        currentIndex = parentIndex;
      } else {
        break;
      }
    }
  }

  heapifyDown(index) {
    let currentIndex = index;
    const length = this.size();

    while (true) {
      const leftIndex = this.getLeftChildIndex(currentIndex);
      const rightIndex = this.getRightChildIndex(currentIndex);
      let smallestIndex = currentIndex;

      if (
        leftIndex < length &&
        this.compare(this.items[leftIndex], this.items[smallestIndex])
      ) {
        smallestIndex = leftIndex;
      }

      if (
        rightIndex < length &&
        this.compare(this.items[rightIndex], this.items[smallestIndex])
      ) {
        smallestIndex = rightIndex;
      }

      if (smallestIndex !== currentIndex) {
        this.swap(currentIndex, smallestIndex);
        currentIndex = smallestIndex;
      } else {
        break;
      }
    }
  }

  getParentIndex(index) {
    return Math.floor((index - 1) / 2);
  }

  getLeftChildIndex(index) {
    return index * 2 + 1;
  }

  getRightChildIndex(index) {
    return index * 2 + 2;
  }

  swap(i, j) {
    [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
  }
}

module.exports = MinHeap;
