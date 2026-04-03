class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
    constructor() {
        this.head = null;
        this.tail = null;
        this._size=0;
  }


  enqueue(value) {
    const newNode = new Node(value);

    if (!this.tail) {
      this.head = this.tail = newNode;
      this._size++;
      return;
    }

    this.tail.next = newNode;
    this.tail = newNode;
    this._size++;
  }

  dequeue() {
    if (!this.head) return undefined;

    const value = this.head.value;
    this.head = this.head.next;

    if (!this.head) this.tail = null;
    this._size--;
    return value;
  }

  size(){
    return this._size;
  }
  remove(value) {
    if (!this.head) return false;

    // If head is the node to remove
    if (this.head.value === value) {
      this.head = this.head.next;
      if (!this.head) this.tail = null;
      this._size--;
      return true;
    }

    let current = this.head;
    while (current.next) {
      if (current.next.value === value) {
        // Remove the node
        current.next = current.next.next;
        // If we removed the tail
        if (!current.next) this.tail = current;
        this._size--;
        return true;
      }
      current = current.next;
    }

    // Node not found
    return false;
  }
}

module.exports = {Queue};