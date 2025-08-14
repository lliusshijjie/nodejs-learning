/**
 * 
 * 
 */

// 1. 引入fs模块
const fs = require('fs');

// 2. 创建写入流对象
const ws = fs.createWriteStream('./座右铭.txt');

// 3. 写入数据
ws.write("abcd\r\n");
ws.write("efgh\r\n");
ws.write("ijkl\r\n");
ws.write("mnop\r\n");

ws.close();