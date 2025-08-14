const fs = require('fs');

// 相对路径
fs.writeFileSync('./index1.html', 'love');
fs.writeFileSync('index2.html', 'you');
fs.writeFileSync('../index2.html', 'you');

// 绝对路径
fs.writeFileSync('D:/index.html', 'love you');
fs.writeFileSync('/index2.html', 'love you too');