// 1. 引入fs模块
const fs = require('fs');

// 2.调用appendFile方法
fs.appendFile('./座右铭.txt', '。择其善者而从之，其不善者而改之', (err) => {
    if (err) {
        console.log('追加失败');
    } else {
        console.log('追加成功');
    }
});

// 使用writeFile方法追加内容
// 注意：writeFile方法默认会覆盖原有内容
fs.writeFile('./座右铭.txt', 'aaa', {flag: a}, (err) => {
    if (err) {
        console.log('追加失败');
    } else {
        console.log('追加成功');
    }    
});

fs.appendFileSync('./座右铭.txt', '\r\n温故而知新，可以为师矣', (err) => {
    if (err) {
        console.log('追加失败');
    } else {
        console.log('追加成功');
    }
});