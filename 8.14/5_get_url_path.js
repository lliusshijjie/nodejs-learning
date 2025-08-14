const http = require('http');
// 导入url模块
const url = require('url');
const server = http.createServer((require, response) => {
    // 解析require.url
    // console.log(require.url);
    let res = url.parse(require.url, true);

    // 路径
    // let pathname = res.pathname;
    // console.log(pathname);
    
    // 查询字符串
    let keyword = res.query.keyword;
    console.log(keyword);
    
    response.end('url');
});

server.listen(9000, () => {
    console.log('服务已经启动...');
});