/**
 * 复制座右铭.txt
 * 
 */

const fs = require('fs');

// 方式一 readFile
// let data = fs.readFileSync('./座右铭.txt');
// fs.writeFileSync('./座右铭_2.txt', data, (err) => {
//     if (err) {
//         console.log('Failed!');
//     } else {
//         console.log('Success!');
//     }
// });

// 方式二 流式操作
// 创建读取流和写入流对象
const rs = fs.createReadStream('./座右铭.txt');
const ws = fs.createWriteStream('./座右铭_4.txt');

// 绑定data事件
rs.on('data', (chunk)=> {
    ws.write(chunk);
});

// end 可选事件
rs.on('end', ()=> {
    console.log('读取完成');
});

// 方式三 pipe
// rs.pipe(ws);