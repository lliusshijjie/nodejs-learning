const fs = require('fs');
const path = require('path');

// console.log(__dirname + '/index.html'); // C:\Users\10424\Desktop\note\Nodejs\8.14/index.html,路径不统一

// 统一路径 resolve
// console.log(path.resolve(__dirname, 'index.html'));
console.log(path.resolve(__dirname, './index.html', './test.txt'));

// 分隔符 sep
console.log(path.sep);

// parse 方法
// __filename：文件的绝对路径
let str = 'C:\\Users\\10424\\Desktop\\note\\Nodejs\\8.14\\1.path.js';
// console.log(__filename);
console.log(path.parse(str));

// basename
console.log(path.basename(str));

// dirname
console.log(path.dirname(str));

// extname
console.log(path.extname(str));



