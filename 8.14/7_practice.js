const http = require('http');

const server = http.createServer((request, response) => {
    // 获取请求的方法
    let {method} = request; // 解构赋值

    // 获取请求的URL路径
    let {pathname} = new URL(request.url, 'http:127.0.0.1'); // 解构赋值

    // 设置UTF-8
    response.setHeader('content-type', 'text/html;charset=utf-8');
    // console.log(method);
    // console.log(pathname);
    if (method === 'GET' && pathname === '/login') {
        response.end('这是登录界面');
    } else if (method == 'GET' && pathname === '/reg') {
        response.end('这是注册界面');
    } else {
        response.end('Not Found!');
    }
    // response.end('practise');
});

server.listen(9000, () => {
    console.log('服务已经启动... 端口 9000 监听中...');    
})