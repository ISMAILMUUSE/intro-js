class Queue {
  constructor() {
    this.items = [];
  }

  // Add item
  enqueue(element) {
    this.items.push(element);
  }

  // Remove item
  dequeue() {
    return this.items.shift();
  }

  // View first item
  front() {
    return this.items[0];
  }

  // Check if empty
  isEmpty() {
    return this.items.length === 0;
  }

  // Display queue
  printQueue() {
    console.log(this.items.join(' '));
  }
}

const queue = new Queue();
queue.enqueue("Ali");
queue.enqueue("Fatima");
queue.enqueue("Omar");
queue.printQueue();  // Ali Fatima Omar

queue.dequeue();     // removes Ali
queue.printQueue();  // Fatima Omar
