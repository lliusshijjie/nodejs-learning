const http = require('http');

const server = http.createServer((require, response) => {
    // 获取请求的方法
    // console.log(require.method);

    // // 获取请求的url,这里URL只包含路径与查询字符串
    // console.log(require.url);

    // // 获取HTTP协议的版本号
    // console.log(require.httpVersion);

    // 获取HTTP的请求头
    console.log(require.headers.host);
    // 设置响应体
    response.end('http'); 
}) ;

server.listen(9000, () => {
    console.log('服务已经启动...');
});