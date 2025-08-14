const http = require('http');
const fs = require('fs');
const server = http.createServer((request, response) => {
    // 读取文件内容
    let html = fs.readFileSync(__dirname + '/table.html');
    response.end(html);
});

server.listen(9000, () => {
    console.log("practise start: ");
});