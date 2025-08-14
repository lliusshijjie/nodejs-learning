// 1.导入fs模块
const fs = require('fs');

// 2.调用unlink方法
// fs.unlink('./data.txt', (err) => {
//     if (err) console.log("failed");
//     else console.log("success");
// });

// 3. 调用rm方法 14.4版本才支持
fs.rm('./letter.txt', (err) => {
    if (err) console.log("failed");
    else console.log("success");
});