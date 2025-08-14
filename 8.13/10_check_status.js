// 1.导入fs模块
const fs = require('fs');

// 2.stat(status的缩写)方法 
fs.stat('./1.txt', (err, data) => {
    if (err) console.log('failed');
    else console.log(data);
    // isFile
    console.log(data.isFile());
    // isDirectory
    console.log(data.isDirectory());
});