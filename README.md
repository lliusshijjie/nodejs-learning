# Node.js 学习项目

这是一个全面的Node.js学习项目，包含了从基础到进阶的各种示例代码和项目实现。

## 📁 项目结构

```
Nodejs/
├── 8.12/                    # Buffer 操作示例
│   ├── buffer_to_string.js  # Buffer转字符串
│   ├── create_buffer.js     # 创建Buffer
│   └── hello.js            # Hello World示例
├── 8.13/                    # 文件操作示例
│   ├── 1_write_file.js     # 写入文件
│   ├── 2_append_write_file.js # 追加写入
│   ├── 3_stream_write.js   # 流式写入
│   ├── 4_read_file.js      # 读取文件
│   ├── 5_stream_read.js    # 流式读取
│   ├── 6_test.js           # 测试文件
│   ├── 7_rename_move.js    # 重命名和移动
│   ├── 8_delete_file.js    # 删除文件
│   ├── 9_dir.js            # 目录操作
│   └── 1.txt               # 测试文本文件
├── 8.14/                    # HTTP服务器示例
│   ├── 1_path.js           # 路径处理
│   ├── 2_create_http.js    # 创建HTTP服务器
│   ├── 3_require.js        # 模块引入
│   ├── 4_require_body.js   # 请求体处理
│   ├── 5_get_url_path.js   # GET请求路径
│   ├── 6_get_url_param.js  # GET请求参数
│   ├── 7_practice.js       # 练习代码
│   ├── 8_response.js       # 响应处理
│   ├── 9_practise_response.js # 响应练习
│   ├── form.html           # 表单页面
│   └── table.html          # 表格页面
├── practise/                # 练习项目
│   ├── practise_response.js # 响应练习
│   ├── script.js           # JavaScript脚本
│   ├── styles.css          # 样式文件
│   └── table.html          # 表格页面
├── static_asset_server/     # 静态资源服务器项目
│   ├── server.js           # 服务器主文件
│   ├── README.md           # 项目说明
│   └── page/               # 静态资源目录
│       ├── table.html      # 主页面
│       ├── css/styles.css  # 样式文件
│       ├── js/script.js    # JavaScript文件
│       └── images/logo.png # 图片文件
└── README.md               # 项目总览（本文件）
```

## 🚀 主要功能

### 1. Buffer 操作 (8.12/)
- Buffer 创建和转换
- 字符串与 Buffer 互转
- 基础 Buffer 操作

### 2. 文件操作 (8.13/)
- 文件读写操作
- 流式文件处理
- 文件系统操作
- 目录管理

### 3. HTTP 服务器 (8.14/)
- 基础 HTTP 服务器
- 请求路径处理
- 参数解析
- 响应处理
- 表单处理

### 4. 练习项目 (practise/)
- 响应式表格页面
- 隔色效果
- 点击高亮功能
- 悬停动画效果

### 5. 静态资源服务器 (static_asset_server/)
- 完整的静态文件服务器
- 支持多种文件类型
- 自动 Content-Type 识别
- 错误处理和 CORS 支持

## 🛠️ 技术栈

- **Node.js** - 运行时环境
- **HTTP 模块** - 网络服务器
- **fs 模块** - 文件系统操作
- **path 模块** - 路径处理
- **Buffer** - 二进制数据处理
- **Streams** - 流式数据处理

## 📖 学习路径

1. **基础阶段** (8.12/): 学习 Buffer 操作
2. **文件操作** (8.13/): 掌握文件系统操作
3. **网络编程** (8.14/): 学习 HTTP 服务器开发
4. **项目实践** (practise/): 综合应用练习
5. **进阶项目** (static_asset_server/): 完整项目实现

## 🚀 快速开始

### 运行基础示例
```bash
# Buffer 操作
node 8.12/hello.js

# 文件操作
node 8.13/1_write_file.js

# HTTP 服务器
node 8.14/2_create_http.js
```

### 运行静态资源服务器
```bash
cd static_asset_server
node server.js
# 访问 http://localhost:9000/table.html
```

### 运行练习项目
```bash
cd practise
# 在浏览器中打开 table.html
```

## 📝 项目特点

- **循序渐进**: 从基础概念到项目实践
- **代码清晰**: 每个示例都有详细注释
- **功能完整**: 涵盖 Node.js 主要应用场景
- **实用性强**: 可直接运行和测试
- **文档完善**: 包含详细的使用说明

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

MIT License

---

**开始你的 Node.js 学习之旅吧！** 🎉
