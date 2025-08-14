const http = require('http');
const fs = require('fs');
const server = http.createServer((request, response) => {
    let {pathname} = new URL(request.url, 'http://127.0.0.1');
    // 读取文件内容
    if (pathname === '/') {
        let html = fs.readFileSync(__dirname + '/table.html');
        response.end(html);
    } else if (pathname === '/styles.css') {
        let css = fs.readFileSync(__dirname + '/styles.css');
        response.end(css);
    } else if (pathname === '/script.js') {
        let js = fs.readFileSync(__dirname + '/script.js');
        response.end(js);
    } else {
        response.statusCode = 404;
        response.end('<h1>Not Found</h1>');
    }
});

server.listen(9000, () => {
    console.log("practise start: ");
});