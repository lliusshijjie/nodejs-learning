// 1. 引入fs模块
const fs = require('fs');

// 2.异步读取
// fs.readFile('./座右铭.txt', (err, data) => {
//     if (err) {
//         console.log('读取文件失败');
//     }
//     console.log(data);
//     console.log(data.toString());
// });

// 3.同步读取
let data = fs.readFileSync('./座右铭.txt');
console.log(data);
console.log(data.toString());