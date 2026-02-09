export class ImageNode {
  constructor(src) {
    this.src = src;
    this.prev = null;
    this.next = null;
  }
}

export class ImageList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null;
  }

  add(src) {
    const node = new ImageNode(src);

    if (!this.head) {
      this.head = this.tail = this.current = node;
      return;
    }

    this.tail.next = node;
    node.prev = this.tail;
    this.tail = node;
  }

  next() {
    if (this.current?.next) {
      this.current = this.current.next;
    }
    return this.current;
  }

  prev() {
    if (this.current?.prev) {
      this.current = this.current.prev;
    }
    return this.current;
  }

  getCurrent() {
    return this.current;
  }
}
