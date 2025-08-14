/**
 * 创建一个HTTP服务，端口为9000，满足以下条件
 * GET /table.html      响应page/table.html
 * GET /css/styles.css  响应page/css/styles.css
 * GET /images/logo.png 响应page/images/logo.png的文件内容
 * 
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((request, response) => {
    let { pathname } = new URL(request.url, 'http://127.0.0.1');
    
    // 设置默认的Content-Type
    let contentType = 'text/html';
    
    // 根据文件扩展名设置正确的Content-Type
    if (pathname.endsWith('.css')) {
        contentType = 'text/css';
    } else if (pathname.endsWith('.js')) {
        contentType = 'application/javascript';
    } else if (pathname.endsWith('.png')) {
        contentType = 'image/png';
    } else if (pathname.endsWith('.jpg') || pathname.endsWith('.jpeg')) {
        contentType = 'image/jpeg';
    }
    
    // 设置响应头
    response.setHeader('Content-Type', contentType);
    response.setHeader('Access-Control-Allow-Origin', '*');
    
    try {
        let filePath;
        
        // 根据路径映射到对应的文件
        if (pathname === '/table.html') {
            filePath = path.join(__dirname, 'page', 'table.html');
        } else if (pathname === '/css/styles.css') {
            filePath = path.join(__dirname, 'page', 'css', 'styles.css');
        } else if (pathname === '/images/logo.png') {
            filePath = path.join(__dirname, 'page', 'images', 'logo.png');
        } else if (pathname === '/js/script.js') {
            filePath = path.join(__dirname, 'page', 'js', 'script.js');
        } else if (pathname === '/') {
            // 根路径重定向到table.html
            response.writeHead(302, { 'Location': '/table.html' });
            response.end();
            return;
        } else {
            // 404 错误
            response.statusCode = 404;
            response.end('<h1>404 - Not Found</h1>');
            return;
        }
        
        // 检查文件是否存在
        if (fs.existsSync(filePath)) {
            // 读取文件内容
            const fileContent = fs.readFileSync(filePath);
            response.end(fileContent);
        } else {
            // 文件不存在
            response.statusCode = 404;
            response.end('<h1>404 - File Not Found</h1>');
        }
        
    } catch (error) {
        console.error('Error reading file:', error);
        response.statusCode = 500;
        response.end('<h1>500 - Internal Server Error</h1>');
    }
});

server.listen(9000, () => {
    console.log("Static Asset Server started on port 9000");
    console.log("Available routes:");
    console.log("  GET /table.html       -> page/table.html");
    console.log("  GET /css/styles.css   -> page/css/styles.css");
    console.log("  GET /images/logo.png  -> page/images/logo.png");
    console.log("  GET /js/script.js     -> page/js/script.js");
});