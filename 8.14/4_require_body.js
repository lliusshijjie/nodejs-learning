const http = require('http');

const server = http.createServer((require, response) => {
    // 声明一个变量
    let body = '';
    // 绑定事件
    require.on('data', (chunk) => {
        body += chunk;
    });
    // 绑定end事件
    require.on('end', () => {
        console.log(body);
        // 响应
        response.end('Hello HTTP');
    });
});

server.listen(9000, () => {
    console.log('服务已经启动...');
});