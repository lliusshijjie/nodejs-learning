// 1.alloc
let buf1 = Buffer.alloc(10);
console.log(buf1);

// 2.allocUnsafe
let buf2 = Buffer.allocUnsafe(10);
console.log(buf2);

// 3.from
let buf3 = Buffer.from('Hello');
let buf4 = Buffer.from([1, 2, 3, 4, 5]);
console.log(buf3);
console.log(buf4);