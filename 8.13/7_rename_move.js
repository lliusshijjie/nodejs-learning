// 1. 导入fs模块
const fs = require('fs');

// 2. 调用rename模块
fs.rename('./letter.txt', '../8.12/letter.txt', (err) => {
    if (err) console.log('failed');
    else console.log('success');
});