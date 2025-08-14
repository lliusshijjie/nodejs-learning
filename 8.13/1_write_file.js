/*
    需求：
    新建一个文件，座右铭.txt， 写入内容，三人行必有我师焉
*/

// 1. 引入fs模块
const fs = require('fs');

// 异步写入文件
// 2. 写入文件
// fs.writeFile('./座右铭.txt', '三人行必有我师焉', (err) => {
//     if (err) {
//         console.log('写入失败');
//     }
//     console.log('写入成功');
// });

// // 注意：写入文件是异步操作，写入成功后会执行回调
// console.log('写入文件操作已发起');

// 同步写入文件
fs.writeFileSync('./data.txt', 'aabbccdd', (err) => {
    if (err) {
        console.log('写入失败');
    } else {
        console.log('写入成功');
    }
});

console.log('写入文件操作已发起');

