// 1.引入文件模块
const fs = require('fs');

// 2.创建读取流对象
const rs = fs.createReadStream('./data.txt');

// 3.绑定 data 事件 chunk(块)
rs.on('data', (chunk) => {
    console.log(chunk.length);
});

// 4.end 可选事件
rs.on('end', ()=> {
    console.log('读取完成');
});