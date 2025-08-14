// 1. 导入fs模块
const fs = require('fs');

// 2. mkdir方法
// fs.mkdir('./html', (err) => {
//     if (err) console.log("failed");
//     else console.log("success");
// });

// 3. 递归创建
// fs.mkdir('./a/b/c', {recursive: true}, err => {
//     if (err) console.log("failed");
//     else console.log("success");
// });

// // 4. 读取文件夹
// fs.readdir('./', (err, data) => {
//     if (err) console.log("failed");
//     console.log(data);
// });

// fs.rmdir('./html', (err) => {
//     if (err) console.log("failed");
//     else console.log("success");
// })

// 递归删除 不推荐使用
// fs.rmdir('./a', {recursive: true}, (err) => {
//     if (err) console.log("failed");
//     else console.log("success");
// })

fs.rm('./a', {recursive: true}, (err) => {
    if (err) console.log("failed");
    else console.log("success");
})
