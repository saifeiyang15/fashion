# 宠物时尚搭配 App

一个基于 React + Express + Supabase 的全栈宠物时尚搭配应用。

## 项目结构

```
宠物时尚搭配App/
├── client/                 # 前端项目
│   ├── src/
│   │   ├── components/    # React 组件
│   │   ├── services/      # API 服务层
│   │   ├── styles/        # 样式文件
│   │   ├── App.jsx        # 主应用组件
│   │   └── index.jsx      # 入口文件
│   ├── index.html
│   ├── package.json
│   └── webpack.config.js
├── server/                # 后端项目
│   ├── config/           # 配置文件
│   ├── routes/           # API 路由
│   ├── index.js          # 服务器入口
│   ├── package.json
│   └── .env.example
└── supabase/             # 数据库脚本
    └── schema.sql        # 数据库表结构
```

## 技术栈

### 前端
- React 18.2.0
- Tailwind CSS 3.3.5
- Webpack 5.89.0
- Babel

### 后端
- Node.js
- Express 4.18.2
- @supabase/supabase-js 2.39.0

### 数据库
- Supabase (PostgreSQL)

## 功能特性

### 人物搭配
- 多种风格选择（休闲、正式、运动、街头）
- 虚拟试衣间
- 试穿历史记录
- 用户登录系统

### 宠物领养
- 宠物列表展示
- 分类筛选（狗狗、猫咪、其他）
- 宠物详情查看
- 收藏功能

### 宠物搭配
- 商品分类（服装、配饰、玩具、美食）
- 商品展示和评分
- 购物车功能

## 快速开始

### 1. 设置 Supabase 数据库

1. 在 [Supabase](https://supabase.com/) 创建一个新项目
2. 在 SQL 编辑器中执行 `supabase/schema.sql` 文件
3. 获取项目的 URL 和 API 密钥

### 2. 配置后端

```bash
cd server
cp .env.example .env
```

编辑 `.env` 文件，填入你的 Supabase 配置：

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PORT=3001
NODE_ENV=development
```

安装依赖并启动后端：

```bash
npm install
npm run dev
```

后端服务将在 `http://localhost:3001` 启动

### 3. 配置前端

在项目根目录创建 `.env` 文件：

```env
REACT_APP_API_URL=http://localhost:3001/api
```

安装依赖并启动前端：

```bash
npm install
npm run dev
```

前端应用将在 `http://localhost:3000` 启动

## API 文档

### 用户相关

- `POST /api/users/login` - 用户登录或注册
- `GET /api/users/:userId` - 获取用户信息
- `PUT /api/users/:userId` - 更新用户信息
- `POST /api/users/logout` - 用户登出

### 服装相关

- `GET /api/outfits` - 获取所有服装（可选风格筛选）
- `GET /api/outfits/:id` - 获取单个服装详情
- `GET /api/outfits/style/:style` - 按风格获取服装

### 宠物相关

- `GET /api/pets` - 获取所有宠物（可选类型筛选）
- `GET /api/pets/:id` - 获取单个宠物详情
- `GET /api/pets/type/:type` - 按类型获取宠物

### 宠物商品相关

- `GET /api/products` - 获取所有商品（可选分类筛选）
- `GET /api/products/:id` - 获取单个商品详情
- `GET /api/products/category/:category` - 按分类获取商品

### 试穿历史相关

- `POST /api/history` - 添加试穿记录
- `GET /api/history/user/:userId` - 获取用户的试穿历史
- `DELETE /api/history/:id` - 删除试穿记录
- `DELETE /api/history/user/:userId/all` - 清空所有试穿历史

### 收藏相关

- `POST /api/favorites` - 添加收藏
- `GET /api/favorites/user/:userId` - 获取用户的收藏列表
- `GET /api/favorites/check` - 检查是否已收藏
- `DELETE /api/favorites/:id` - 删除收藏
- `DELETE /api/favorites/unfavorite` - 取消收藏

### 购物车相关

- `POST /api/cart` - 添加到购物车
- `GET /api/cart/user/:userId` - 获取用户的购物车
- `PUT /api/cart/:id` - 更新购物车商品数量
- `DELETE /api/cart/:id` - 删除购物车商品
- `DELETE /api/cart/user/:userId/all` - 清空购物车

## 数据库表结构

### users
- id (UUID, 主键)
- workid (VARCHAR, 唯一)
- name (VARCHAR)
- head_img (TEXT)
- email (VARCHAR)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### outfits
- id (SERIAL, 主键)
- name (VARCHAR)
- style (VARCHAR)
- image (TEXT)
- price (VARCHAR)
- color (VARCHAR)
- description (TEXT)
- created_at (TIMESTAMP)

### pets
- id (SERIAL, 主键)
- name (VARCHAR)
- type (VARCHAR)
- breed (VARCHAR)
- age (VARCHAR)
- gender (VARCHAR)
- image (TEXT)
- location (VARCHAR)
- personality (VARCHAR)
- hobbies (TEXT[])
- health (VARCHAR)
- description (TEXT)
- created_at (TIMESTAMP)

### pet_products
- id (SERIAL, 主键)
- name (VARCHAR)
- category (VARCHAR)
- image (TEXT)
- price (VARCHAR)
- rating (DECIMAL)
- description (TEXT)
- created_at (TIMESTAMP)

### try_on_history
- id (SERIAL, 主键)
- user_id (UUID, 外键)
- outfit_id (INTEGER, 外键)
- tried_at (TIMESTAMP)

### favorites
- id (SERIAL, 主键)
- user_id (UUID, 外键)
- item_type (VARCHAR)
- item_id (INTEGER)
- created_at (TIMESTAMP)

### shopping_cart
- id (SERIAL, 主键)
- user_id (UUID, 外键)
- product_id (INTEGER, 外键)
- quantity (INTEGER)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## 开发说明

### 前端开发
- 组件位于 `src/components/`
- API 调用封装在 `src/services/api.js`
- 样式使用 Tailwind CSS

### 后端开发
- 路由位于 `server/routes/`
- 配置文件在 `server/config/`
- 使用 Supabase 客户端进行数据库操作

## 部署

### 前端部署
```bash
npm run build
# 将 dist 目录部署到静态服务器
```

### 后端部署
```bash
# 设置生产环境变量
NODE_ENV=production
npm start
```

## 许可证

MIT
