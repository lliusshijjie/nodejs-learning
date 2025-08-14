# 静态资源服务器 (Static Asset Server)

这是一个基于 Node.js 的 HTTP 静态资源服务器，端口为 9000。

## 🚀 功能特性

- 提供静态文件服务
- 支持多种文件类型（HTML、CSS、JS、图片等）
- 自动设置正确的 Content-Type 头
- 错误处理和 404 页面
- CORS 支持

## 📁 目录结构

```
static_asset_server/
├── server.js              # 服务器主文件
├── README.md              # 说明文档
└── page/                  # 静态资源目录
    ├── table.html         # 主页面
    ├── css/
    │   └── styles.css     # 样式文件
    ├── js/
    │   └── script.js      # JavaScript 文件
    └── images/
        └── logo.png       # 图片文件
```

## 🛠️ 使用方法

### 1. 启动服务器

```bash
cd static_asset_server
node server.js
```

### 2. 访问地址

服务器启动后，可以通过以下地址访问：

- **主页面**: http://localhost:9000/table.html
- **CSS 文件**: http://localhost:9000/css/styles.css
- **JS 文件**: http://localhost:9000/js/script.js
- **图片文件**: http://localhost:9000/images/logo.png

### 3. 根路径重定向

访问 http://localhost:9000/ 会自动重定向到 /table.html

## 📋 支持的路由

| 路由 | 响应文件 | 说明 |
|------|----------|------|
| GET / | 重定向到 /table.html | 根路径重定向 |
| GET /table.html | page/table.html | 主页面 |
| GET /css/styles.css | page/css/styles.css | 样式文件 |
| GET /js/script.js | page/js/script.js | JavaScript 文件 |
| GET /images/logo.png | page/images/logo.png | 图片文件 |

## ✨ 页面特性

- **美观的表格设计**：4×3 数据表格
- **隔色效果**：奇偶行不同背景色
- **交互功能**：点击单元格高亮显示
- **悬停效果**：鼠标悬停时的视觉反馈
- **响应式设计**：支持移动设备
- **动画效果**：脉冲动画和过渡效果

## 🔧 技术实现

- **Node.js** + **HTTP 模块**
- **文件系统操作** (fs 模块)
- **路径处理** (path 模块)
- **错误处理** 和 **状态码管理**
- **Content-Type 自动识别**

## 🚨 注意事项

1. 确保 `page` 目录及其子目录存在
2. 图片文件需要是真实的 PNG 格式（当前为占位符）
3. 服务器默认监听 9000 端口
4. 支持 CORS，允许跨域访问

## 📝 扩展说明

如需添加新的静态资源：

1. 在 `page` 目录下创建相应的子目录
2. 在 `server.js` 中添加新的路由映射
3. 确保文件路径正确

## 🎯 测试建议

1. 启动服务器后，在浏览器中访问 http://localhost:9000/table.html
2. 测试表格的交互功能（点击、悬停）
3. 检查浏览器开发者工具中的网络请求
4. 验证 CSS 和 JS 文件是否正确加载
