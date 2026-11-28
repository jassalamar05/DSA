class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;

    this.prev = null;
    this.next = null;
  }
}

// thinking 1
function LRU(capacity) {
  let head = null;
  let tail = null;
  let count = 0;

  let map = new Map();

  // put

  function put(key, value) {
    let newNode = new Node(key, value);

    // empty lsut hai thne
    if (head === null) {
      head = newNode;
      tail = newNode;
    } else {
      newNode.prev = tail;
      tail.next = newNode;

      tail = newNode;
    }
    //map mei node save kro

    // step 1: save inn map
    map.set(key, newNode);
    count++;

    if (count > capacity) {
      let oldhead = head;

      head = head.next;
      head.prev = null;

      //map se old npode remove kro
      //map se old remove node kro bas
      map.delete(oldhead.key);
      count--;
    }
  }

  // get
  function get(key) {
    // map se direvt noed

    let current = map.get(key);
    if (current === undefined) {
      return -1;
    }

    // Already tail
    if (current === tail) {
      return current.value;
    }

    // =============================
    // CURRENT REMOVE
    // =============================

    if (current === head) {
      head = head.next;

      head.prev = null;
    } else {
      current.prev.next = current.next;

      current.next.prev = current.prev;
    }

    // =============================
    // CURRENT → TAIL
    // =============================

    current.next = null;

    current.prev = tail;

    tail.next = current;

    tail = current;

    return current.value;
  }

  function print() {
    let current = head;
    let arr = [];
    while (current !== null) {
      arr.push([current.key, current.value]);
      current = current.next;
    }
    console.log(arr);
  }
  return { put, get, print };
}

let cache = LRU(3);

cache.put(1, 100);
cache.put(2, 200);
cache.get(1)
cache.put(3,100)
cache.print();
