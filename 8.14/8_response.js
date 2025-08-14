const { realpath } = require('fs');
const http = require('http');

const server = http.createServer((request, response) => {
    // 设置响应状态码
    // response.statusCode = 200;

    // 响应状态的描述, 一般没有必要设置，主要原因是一般Code 和 Message是对应的
    // response.statusMessage = 'i love you';

    // 设置响应头
    // response.setHeader('content-type', 'text/html;charset=utf-8');
    // response.setHeader('Server', 'Node.js');
    // response.setHeader('Myhead', 'abcdef');
    // response.setHeader('test',['a','b','c']);

    // 设置响应体
    response.write('This is a ');
    response.end('response');
    // response.end('response'); // 只能设置一次结束response.end()
});

server.listen(9000, () => {
    console.log('服务已经启动...');
})

